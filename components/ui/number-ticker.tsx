'use client';

/* Adapted from Magic UI "Number Ticker". The server HTML holds the final value; after hydration,
   once in view, it fades in and counts from startValue up to the value (1.2s ease-out). Static under reduced motion. */
import { useEffect, useRef } from 'react';
import { animate, motion } from 'framer-motion';
import { useReveal } from './use-reveal';

export function NumberTicker({
  value, suffix = '', startValue = 0, delay = 0, className,
}: { value: number; suffix?: string; startValue?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const { show, reduce } = useReveal(ref, { margin: '0px' });

  useEffect(() => {
    if (!show || reduce || !num.current) return;
    num.current.textContent = String(startValue);
    const controls = animate(startValue, value, {
      delay,
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (num.current) num.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [show, reduce, value, startValue, delay]);

  return (
    <motion.span
      ref={ref}
      data-reveal=""
      className={`tabular-nums ${className ?? ''}`}
      initial="ssr"
      animate={show ? { opacity: [0, 1] } : undefined}
      transition={{ duration: reduce ? 0 : 0.3, ease: 'easeOut' }}
    >
      <span ref={num}>{value}</span>
      {suffix}
    </motion.span>
  );
}
