'use client';

/* Shared reveal gate for every entrance animation.
   - Server HTML carries no hidden inline styles: elements are marked [data-reveal] and only
     hidden by CSS once <html> has the "js" class (set by the boot script), so no-JS, link
     previews and print always show the content.
   - Animations start after hydration (mounted), when the element scrolls into view. Components pass
     initial="ssr" (a variant that does not exist): no inline styles on the server, and unlike
     initial={false} it does not block the later keyframe animation.
   - Safety nets: no IntersectionObserver or an automated browser → show at once; printing → show;
     anything already in or above the viewport that is still hidden ~1.5s after the page went idle,
     or once scrolling settles (e.g. the last lines at the very bottom of the page) → show. */
import { useEffect, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

type Opts = { margin?: string; inView?: boolean };

const afterIdle = (fn: () => void) => {
  let t: ReturnType<typeof setTimeout> | undefined;
  let idle: number | undefined;
  const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
  const start = () => { idle = ric(() => { t = setTimeout(fn, 1500); }) as number; };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  return () => {
    window.removeEventListener('load', start);
    if (t) clearTimeout(t);
    if (idle !== undefined) (window.cancelIdleCallback ?? clearTimeout)(idle);
  };
};

/* Screenshot tools and print never scroll, so native lazy images would stay blank: load them all */
let eagerHooked = false;
const loadAllImages = () => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
const hookEagerImages = () => {
  if (eagerHooked) return;
  eagerHooked = true;
  if (navigator.webdriver) loadAllImages();
  window.addEventListener('beforeprint', loadAllImages);
};

/* One shared, debounced "scroll settled" listener for all pending reveals */
const settled = new Set<() => void>();
let settleTimer: ReturnType<typeof setTimeout> | undefined;
const onScroll = () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => settled.forEach((fn) => fn()), 250);
};
const onSettled = (fn: () => void) => {
  if (!settled.size) window.addEventListener('scroll', onScroll, { passive: true });
  settled.add(fn);
  return () => {
    settled.delete(fn);
    if (!settled.size) window.removeEventListener('scroll', onScroll);
  };
};

export function useReveal(ref: RefObject<Element>, { margin = '0px 0px -8% 0px', inView = true }: Opts = {}) {
  const [mounted, setMounted] = useState(false);
  const [forced, setForced] = useState(false);
  const seen = useInView(ref, { once: true, margin: margin as `${number}px` });
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.add('hydrated');
    hookEagerImages();
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!inView || seen || forced) return;
    if (typeof IntersectionObserver === 'undefined' || navigator.webdriver) {
      setForced(true);
      return;
    }
    const force = () => setForced(true);
    const check = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r && r.top < window.innerHeight) force();
    };
    window.addEventListener('beforeprint', force);
    const stopIdle = afterIdle(check);
    const stopSettle = onSettled(check);
    return () => {
      window.removeEventListener('beforeprint', force);
      stopIdle();
      stopSettle();
    };
  }, [inView, seen, forced, ref]);

  return { show: mounted && (!!reduce || !inView || seen || forced), reduce: !!reduce };
}
