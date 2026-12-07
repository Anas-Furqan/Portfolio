'use client';

/* Route enter transition (fade + 8px rise). Wraps <main> only, so the fixed navbar is not transformed. */
import { useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from './use-reveal';

export function PageTransition({ children, id }: { children: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { show, reduce } = useReveal(ref, { inView: false });
  return (
    <motion.main
      ref={ref}
      id={id}
      tabIndex={id ? -1 : undefined}
      data-reveal=""
      initial="ssr"
      animate={show ? { opacity: [0, 1], y: [8, 0] } : undefined}
      transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  );
}
