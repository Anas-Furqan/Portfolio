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
    <div className="intro fixed inset-0 z-[100] flex-col items-center justify-center gap-6 bg-bg" aria-hidden>
      <span className="serif text-3xl">Anas Furqan</span>
      <span className="h-px w-32 overflow-hidden bg-line">
        <span className="intro-bar block h-full bg-fg" />
      </span>
    </div>
  );
}
