import { useEffect, useRef, useState } from 'react';
import { site } from '../../data/site';

const field =
  'w-full rounded-[12px] border border-ivory/15 bg-obsidian/60 px-5 py-4 text-[0.95rem] font-light text-ivory placeholder:text-ivory/40 transition-colors focus:border-champagne focus:outline-none';
const selectArrow = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23d9b97a' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E\")";
const label = 'mb-2 block text-[0.68rem] uppercase tracking-[0.22em] text-ivory/60';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [thanks, setThanks] = useState(false);
  const [first, setFirst] = useState('');
  const opened = useRef(Date.now()); // time trap: bots fill the form instantly
  const formRef = useRef<HTMLFormElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus('sending');

    // Hidden trap field filled in: a bot. Pretend it worked and send nothing.
    if (data.company_url) {
      setFirst(String(data.name || '').split(' ')[0]);
      setStatus('idle');
      setThanks(true);
      form.reset();
      return;
    }

    try {
      if (!site.contactEndpoint) throw new Error('Contact endpoint is not set.');
      const res = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - opened.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setFirst(String(data.name || '').split(' ')[0]);
      form.reset();
      opened.current = Date.now();
      setStatus('idle');
      lastFocus.current = document.activeElement as HTMLElement | null;
      setThanks(true);
    } catch {
      setStatus('error');
    }
  }

  // Thank-you pop-up: focus it, lock page scroll, close with Escape.
  useEffect(() => {
    if (!thanks) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setThanks(false); if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [thanks]);

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} className="relative grid gap-6">
        {/* Bot trap. Hidden from people and screen readers. Real visitors never fill it in. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
          <label htmlFor="company_url">Leave this field empty</label>
          <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div><label className={label} htmlFor="name">Full name</label><input id="name" name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Dr. Jane Smith" /></div>
          <div><label className={label} htmlFor="email">Email</label><input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@practice.com" /></div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div><label className={label} htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} placeholder="(555) 000-0000" /></div>
          <div>
            <label className={label} htmlFor="type">Practice type</label>
            <select id="type" name="type" className={`${field} appearance-none bg-no-repeat pr-12`} style={{ backgroundImage: selectArrow, backgroundPosition: 'right 1.4rem center', backgroundSize: '0.9rem' }} defaultValue="">
              <option value="" disabled>Select one</option>
              <option>Plastic surgery</option><option>Med spa</option><option>Dermatology</option><option>Dental</option><option>Other</option>
            </select>
          </div>
        </div>
        <div><label className={label} htmlFor="message">How can we help?</label><textarea id="message" name="message" required maxLength={5000} rows={5} className={field} placeholder="Tell us about your practice and your goals" /></div>

        <div className="flex flex-wrap items-center gap-6">
          <button type="submit" disabled={status === 'sending'} className="btn-lux disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send message'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          {status === 'error' && (
            <p role="alert" className="text-sm text-[#e7a3a3]">
              Your message did not send. Please try again, or call <a className="underline" href={site.phoneHref}>{site.phone}</a>.
            </p>
          )}
        </div>
        <p className="text-sm font-light text-ivory/60">
          Prefer email? Write to <a className="text-champagne underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </form>

      {thanks && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-5" role="presentation">
          <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm" onClick={() => setThanks(false)} aria-hidden="true" />
          <div role="dialog" aria-modal="true" aria-labelledby="thanks-title" aria-describedby="thanks-text" className="thanks-card relative w-full max-w-md rounded-[14px] border border-champagne/40 bg-graphite p-9 text-center shadow-[0_30px_80px_-20px_rgb(0_0_0/.8)]">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-champagne/50 text-champagne" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <h2 id="thanks-title" className="mt-6 font-display text-3xl font-light text-ivory">Thank you{first ? `, ${first}` : ''}.</h2>
            <p id="thanks-text" className="lead mt-3">Your message is on its way to Brittany. We will reply within one business day.</p>
            <button ref={closeRef} type="button" onClick={() => setThanks(false)} className="btn-lux mt-8 inline-flex">Close</button>
          </div>
        </div>
      )}
    </>
  );
}
