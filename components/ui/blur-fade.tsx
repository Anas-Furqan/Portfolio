'use client';

/* Adapted from Magic UI "Blur Fade" (magicui.design/r/blur-fade): framer-motion, our easing,
   runs once in view, instant under prefers-reduced-motion. */
import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

type Tag = 'div' | 'li' | 'p' | 'span' | 'ul' | 'dl' | 'dt' | 'dd';

type Props = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode;
  as?: Tag;
  delay?: number;
  duration?: number;
  offset?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  /** false = play on mount instead of on scroll into view */
  inView?: boolean;
  blur?: string;
};

export function BlurFade({
  children, as = 'div', delay = 0, duration = 0.5, offset = 12, direction = 'up', inView = true, blur = '6px', ...props
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduce = useReducedMotion();
  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y';
  const from = direction === 'up' || direction === 'left' ? offset : -offset;
  const show = reduce || !inView || seen;
  const Comp = motion[as] as typeof motion.div;

  return (
    <Comp
      ref={ref}
      initial={{ opacity: 0, [axis]: from, filter: `blur(${blur})` }}
      animate={show ? { opacity: 1, [axis]: 0, filter: 'blur(0px)' } : undefined}
      transition={reduce ? { duration: 0 } : { delay, duration, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </Comp>
  );
}
