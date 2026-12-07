'use client';

/* Motion re-build of React Bits "Split Text" (the original needs GSAP):
   letters rise from 40% and fade in on load, ~25ms apart. */
import { motion, useReducedMotion } from 'framer-motion';

export function SplitText({ text, delay = 0, stagger = 0.025, className }: { text: string; delay?: number; stagger?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={className} aria-hidden>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: '40%' }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : { delay: delay + i * stagger, duration: 0.5, ease: 'easeOut' }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}
