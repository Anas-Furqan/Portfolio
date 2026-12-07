'use client';

import { useEffect } from 'react';

/*
 * Fades/slides in every [data-reveal] element as it enters the viewport.
 * Content is fully visible without JS or with prefers-reduced-motion:
 * the hidden state only applies once <html> has .reveal-on.
 * Optional stagger: style={{ '--d': '80ms' }}.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const watch = (scope: ParentNode) =>
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        // Already on screen at mount (e.g. deep link / refresh mid-page): show at once
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0 && !root.classList.contains('reveal-on')) el.classList.add('is-in');
        else io.observe(el);
      });

    watch(document);
    root.classList.add('reveal-on');

    // Pick up elements rendered later ("Show more", route changes)
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof HTMLElement && (n.matches('[data-reveal]') ? io.observe(n) : watch(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);

  return null;
}
