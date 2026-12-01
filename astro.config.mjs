import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import imgSize from './src/integrations/imgSize.mjs';

export default defineConfig({
  site: 'https://www.luminarymarketingagency.com',
  trailingSlash: 'always',
  redirects: { '/home-2': '/' },
  integrations: [
    react(),
    imgSize(),
    // Keep unfinished and placeholder pages out of the sitemap (they are also noindex).
    sitemap({ lastmod: new Date(), filter: (page) => !/\/(work|blog|404|connect)(\/|$)/.test(new URL(page).pathname) }),
  ],
  vite: { plugins: [tailwindcss()] },
});
