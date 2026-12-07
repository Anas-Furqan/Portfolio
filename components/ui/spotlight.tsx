'use client';

/* Adapted from Aceternity "Spotlight New": one soft warm glow instead of the blue cone pair.
   Fades in once, then drifts very slowly while on screen. */
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useOnScreen } from './use-on-screen';

export function Spotlight({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.7, ease: 'easeOut' }}
    >
      <motion.div
        className="h-full w-full rounded-full"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
        animate={on && !reduce ? { x: [0, 24, 0], y: [0, -16, 0] } : undefined}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
