'use client';

/* Hairline that draws in (scaleX 0 → 1) once in view. Visible without JS (see use-reveal.ts). */
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from './use-reveal';

export function DrawLine({ className = '', delay = 0, duration = 0.7 }: { className?: string; delay?: number; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { show, reduce } = useReveal(ref, { margin: '0px' });
  return (
    <motion.div
      ref={ref}
      aria-hidden
      data-reveal="line"
      className={`h-px origin-left bg-line ${className}`}
      initial={false}
      animate={show ? { scaleX: [0, 1] } : undefined}
      transition={reduce ? { duration: 0 } : { delay, duration, ease: 'easeOut' }}
    />
  );
}
