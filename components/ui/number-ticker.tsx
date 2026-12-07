'use client';

/* Adapted from Magic UI "Number Ticker". The server HTML holds the final value; after hydration,
   once in view, it fades in and springs from startValue up to the value. Static under reduced motion. */
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReveal } from './use-reveal';

export function NumberTicker({
  value, suffix = '', startValue = 0, delay = 0, className,
}: { value: number; suffix?: string; startValue?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(startValue);
  const spring = useSpring(mv, { damping: 60, stiffness: 100 });
  const { show, reduce } = useReveal(ref, { margin: '0px' });

  useEffect(() => {
    if (!show || reduce || !num.current) return;
    num.current.textContent = String(startValue);
    const unsub = spring.on('change', (v) => {
      if (num.current) num.current.textContent = String(Math.round(v));
    });
    const t = setTimeout(() => mv.set(value), delay * 1000);
    return () => {
      clearTimeout(t);
      unsub();
    };
  }, [show, reduce, value, startValue, delay, mv, spring]);

  return (
    <motion.span
      ref={ref}
      data-reveal=""
      className={`tabular-nums ${className ?? ''}`}
      initial={false}
      animate={show ? { opacity: [0, 1] } : undefined}
      transition={{ duration: reduce ? 0 : 0.3, ease: 'easeOut' }}
    >
      <span ref={num}>{value}</span>
      {suffix}
    </motion.span>
  );
}
