'use client';

/* Motion re-build of React Bits "Split Text" (the original needs GSAP):
   letters rise from 40% and fade in after hydration, ~25ms apart. */
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from './use-reveal';

export function SplitText({ text, delay = 0, stagger = 0.025, className }: { text: string; delay?: number; stagger?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { show, reduce } = useReveal(ref, { inView: false });
  return (
    <span ref={ref} className={className} aria-hidden>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          data-reveal=""
          className="inline-block"
          initial={false}
          animate={show ? { opacity: [0, 1], y: ['40%', '0%'] } : undefined}
          transition={reduce ? { duration: 0 } : { delay: delay + i * stagger, duration: 0.5, ease: 'easeOut' }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}
