// After the build, add width and height to every local <img> that has none.
// This stops the page from jumping while images load (better layout stability).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function imgSize() {
  return {
    name: 'img-size',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const cache = new Map();
        let fixed = 0;
        const dims = async (src) => {
          if (cache.has(src)) return cache.get(src);
          const file = join(root, decodeURIComponent(src.split('?')[0]));
          let r = null;
          if (existsSync(file)) {
            try { const m = await sharp(file).metadata(); if (m.width && m.height) r = [m.width, m.height]; } catch {}
          }
          cache.set(src, r);
          return r;
        };
        for (const f of await walk(root)) {
          let html = await readFile(f, 'utf8');
          const tags = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
          let changed = false;
          for (const tag of new Set(tags)) {
            if (/\swidth=/.test(tag) && /\sheight=/.test(tag)) continue;
            const src = tag.match(/\ssrc="(\/[^"]+)"/)?.[1];
            if (!src) continue;
            const d = await dims(src);
            if (!d) continue;
            const next = tag
              .replace(/\s(width|height)="[^"]*"/g, '')
              .replace(/^<img\b/, `<img width="${d[0]}" height="${d[1]}"`);
            html = html.split(tag).join(next);
            changed = true; fixed++;
          }
          if (changed) await writeFile(f, html);
        }
        logger.info(`added width and height to ${fixed} image tags`);
      },
    },
  };
}
