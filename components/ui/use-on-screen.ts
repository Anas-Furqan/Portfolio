'use client';

import { useEffect, useState, type RefObject } from 'react';

/** True while the element is on screen — used to pause looping effects off-screen. */
export function useOnScreen(ref: RefObject<Element>, margin = '0px') {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return on;
}
