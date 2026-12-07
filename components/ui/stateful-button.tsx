'use client';

/* Adapted from Aceternity "Stateful Button": idle → spinner → check, driven by the form's state
   (the original drives itself from onClick). Shakes gently once on error. Orange via .btn-primary. */
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type State = 'idle' | 'loading' | 'success' | 'error';

const swap = { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 } };

export function StatefulButton({
  state, children, className = '', ...props
}: { state: State; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'>) {
  const reduce = useReducedMotion();
  const t = { duration: reduce ? 0 : 0.2, ease: 'easeOut' } as const;
  return (
    <motion.button
      {...props}
      className={`btn-primary min-w-[168px] ${className}`}
      animate={state === 'error' && !reduce ? { x: [0, -4, 4, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === 'loading' ? (
          <motion.span key="loading" className="inline-flex items-center gap-2" {...swap} transition={t}>
            <motion.svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            >
              <path d="M12 3a9 9 0 1 0 9 9" />
            </motion.svg>
            Sending…
          </motion.span>
        ) : state === 'success' ? (
          <motion.span key="success" className="inline-flex items-center gap-2" {...swap} transition={t}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12l5 5L20 7" />
            </svg>
            Sent
          </motion.span>
        ) : (
          <motion.span key="idle" className="inline-flex items-center gap-2" {...swap} transition={t}>
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
