'use client';

/* Route enter transition (fade + 8px rise). Wraps <main> only, so the fixed navbar is not transformed. */
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function PageTransition({ children, id }: { children: ReactNode; id?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.main
      id={id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  );
}
