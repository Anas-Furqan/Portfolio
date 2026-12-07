'use client';

import { useEffect } from 'react';

/*
 * Intro overlay. Only visible when <html data-intro> is set, which the inline
 * script in app/layout.tsx does on the first visit of a browser session to "/"
 * (not on refresh, not on deep links with ?query or #hash).
 */
export default function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute('data-intro')) return;
    const t = setTimeout(() => html.removeAttribute('data-intro'), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="intro fixed inset-0 z-[100] flex-col items-center justify-center gap-6" style={{ background: 'var(--bg-base)' }} aria-hidden>
      <span
        className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold"
        style={{ background: 'var(--accent-solid)', color: '#fff' }}
      >
        AF
      </span>
      <span className="font-mono text-sm uppercase tracking-[0.2em]" style={{ color: 'var(--ink-2)' }}>
        Anas Furqan
      </span>
      <span className="h-px w-40 overflow-hidden" style={{ background: 'var(--line)' }}>
        <span className="intro-bar block h-full" style={{ background: 'var(--accent)' }} />
      </span>
    </div>
  );
}
