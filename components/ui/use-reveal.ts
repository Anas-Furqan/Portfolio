'use client';

/* Shared reveal gate for every entrance animation.
   - Server HTML carries no hidden inline styles: elements are marked [data-reveal] and only
     hidden by CSS once <html> has the "js" class (set by the boot script), so no-JS, link
     previews and print always show the content.
   - Animations start after hydration (mounted), when the element scrolls into view.
   - Safety nets: no IntersectionObserver or an automated browser → show at once; printing → show;
     anything already in or above the viewport that is still hidden ~1.5s after the page went idle → show. */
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

export function useReveal(ref: RefObject<Element>, { margin = '0px 0px -8% 0px', inView = true }: Opts = {}) {
  const [mounted, setMounted] = useState(false);
  const [forced, setForced] = useState(false);
  const seen = useInView(ref, { once: true, margin: margin as `${number}px` });
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.add('hydrated');
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!inView || seen || forced) return;
    if (typeof IntersectionObserver === 'undefined' || navigator.webdriver) {
      setForced(true);
      return;
    }
    const force = () => setForced(true);
    window.addEventListener('beforeprint', force);
    const stop = afterIdle(() => {
      const r = ref.current?.getBoundingClientRect();
      if (r && r.top < window.innerHeight) force();
    });
    return () => {
      window.removeEventListener('beforeprint', force);
      stop();
    };
  }, [inView, seen, forced, ref]);

  return { show: mounted && (!!reduce || !inView || seen || forced), reduce: !!reduce };
}
