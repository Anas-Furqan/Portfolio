'use client';

/* Adapted from Magic UI "Number Ticker": springs from startValue to value once in view. */
import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function NumberTicker({ value, startValue = 0, delay = 0, className }: { value: number; startValue?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(startValue);
  const spring = useSpring(mv, { damping: 60, stiffness: 100 });
  const inView = useInView(ref, { once: true, margin: '0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = String(value);
      return;
    }
    const t = setTimeout(() => mv.set(value), delay * 1000);
    return () => clearTimeout(t);
  }, [inView, reduce, value, delay, mv]);

  useEffect(
    () =>
      spring.on('change', (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      }),
    [spring],
  );

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {startValue}
    </span>
  );
}
