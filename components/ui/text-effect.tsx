'use client';

/* Adapted from Motion Primitives "TextEffect" (motion-primitives.com/c/text-effect):
   per-word or per-char reveal with the fade-in-blur / slide presets, once in view.
   Also used for the footer name (Magic UI "Text Animate" blur-in has the same behaviour). */
import { useRef, type ElementType } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from './use-reveal';

const presets = {
  slide: { opacity: [0, 1], y: ['40%', '0%'] },
  blur: { opacity: [0, 1], filter: ['blur(10px)', 'blur(0px)'], y: [6, 0] },
};

type Props = {
  children: string;
  as?: ElementType;
  per?: 'word' | 'char';
  preset?: keyof typeof presets;
  className?: string;
  delay?: number;
  stagger?: number;
  /** false = play on mount */
  inView?: boolean;
};

export function TextEffect({
  children, as: Tag = 'p', per = 'word', preset = 'slide', className, delay = 0, stagger, inView = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { show, reduce } = useReveal(ref, { inView, margin: '0px 0px -10% 0px' });
  const step = stagger ?? (per === 'char' ? 0.025 : 0.06);
  const words = children.split(/(\s+)/);
  const item = presets[preset];
  let i = 0;

  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {words.map((w, wi) =>
        /^\s+$/.test(w) ? (
          <span key={wi}> </span>
        ) : (
          <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
            {(per === 'char' ? [...w] : [w]).map((part, pi) => {
              const d = delay + step * i++;
              return (
                <motion.span
                  key={pi}
                  className="inline-block"
                  data-reveal=""
                  initial={false}
                  animate={show ? item : undefined}
                  transition={reduce ? { duration: 0 } : { delay: d, duration: 0.5, ease: 'easeOut' }}
                >
                  {part}
                </motion.span>
              );
            })}
          </span>
        ),
      )}
    </Tag>
  );
}
