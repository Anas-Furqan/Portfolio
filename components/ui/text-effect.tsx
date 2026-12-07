'use client';

/* Adapted from Motion Primitives "TextEffect" (motion-primitives.com/c/text-effect):
   per-word or per-char reveal with the fade-in-blur / slide presets, once in view.
   Also used for the footer name (Magic UI "Text Animate" blur-in has the same behaviour). */
import { useRef, type ElementType } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';

const presets: Record<'slide' | 'blur', Variants> = {
  slide: { hidden: { opacity: 0, y: '40%' }, visible: { opacity: 1, y: 0 } },
  blur: { hidden: { opacity: 0, filter: 'blur(10px)', y: 6 }, visible: { opacity: 1, filter: 'blur(0px)', y: 0 } },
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
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const show = reduce || !inView || seen;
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
                  variants={item}
                  initial="hidden"
                  animate={show ? 'visible' : 'hidden'}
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
