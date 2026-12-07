'use client';

/* Adapted from Magic UI "Blur Fade" (magicui.design/r/blur-fade): framer-motion, our easing,
   runs once in view, instant under prefers-reduced-motion. Hidden state comes from CSS
   ([data-reveal] under html.js), never from server inline styles — see use-reveal.ts. */
import { useRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useReveal } from './use-reveal';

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
  const { show, reduce } = useReveal(ref, { inView });
  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y';
  const from = direction === 'up' || direction === 'left' ? offset : -offset;
  const Comp = motion[as] as typeof motion.div;

  return (
    <Comp
      ref={ref}
      data-reveal=""
      initial={false}
      animate={show ? { opacity: [0, 1], [axis]: [from, 0], filter: [`blur(${blur})`, 'blur(0px)'] } : undefined}
      transition={reduce ? { duration: 0 } : { delay, duration, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </Comp>
  );
}
