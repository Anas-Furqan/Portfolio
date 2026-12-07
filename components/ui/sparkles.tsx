'use client';

/* Adapted from Magic UI "Sparkles Text": a few small, slow warm sparkles around one glyph.
   Low density, starts after load, pauses off-screen, none under reduced motion. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useOnScreen } from './use-on-screen';

type Spark = { x: number; y: number; s: number; delay: number; color: string };
const PATH =
  'M9.83.84c.23-.63 1.12-.63 1.35 0l.69 1.88c.54 1.47.53 3.67 1.64 4.78 1.1 1.1 3.3 1.1 4.77 1.64l1.88.69c.63.23.63 1.12 0 1.35l-1.88.69c-1.47.54-3.67.53-4.77 1.64-1.11 1.1-1.1 3.3-1.64 4.77l-.69 1.88c-.23.63-1.12.63-1.35 0l-.69-1.88c-.54-1.47-.53-3.67-1.64-4.77-1.1-1.11-3.3-1.1-4.77-1.64l-1.88-.69c-.63-.23-.63-1.12 0-1.35l1.88-.69c1.47-.54 3.67-.53 4.77-1.64 1.11-1.1 1.1-3.3 1.64-4.78L9.83.84Z';

export function Sparkles({ children, count = 4 }: { children: ReactNode; count?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useOnScreen(ref);
  const reduce = useReducedMotion();
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const colors = ['var(--accent)', '#F2A774'];
    setSparks(
      Array.from({ length: count }, (_, i) => ({
        x: -60 + Math.random() * 220,
        y: -40 + Math.random() * 120,
        s: 0.35 + Math.random() * 0.35,
        delay: 1.2 + i * 0.9 + Math.random(),
        color: colors[i % 2],
      })),
    );
  }, [count]);

  return (
    <span ref={ref} className="relative inline-block">
      {on && !reduce &&
        sparks.map((p, i) => (
          <motion.svg
            key={i}
            aria-hidden
            viewBox="0 0 21 21"
            width="16"
            height="16"
            className="pointer-events-none absolute"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0, p.s, 0], rotate: [75, 120] }}
            transition={{ duration: 1.6, delay: p.delay, repeat: Infinity, repeatDelay: 2.5 + i * 0.7, ease: 'easeOut' }}
          >
            <path d={PATH} fill={p.color} />
          </motion.svg>
        ))}
      {children}
    </span>
  );
}
