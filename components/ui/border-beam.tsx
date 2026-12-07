'use client';

/* Adapted from Magic UI "Border Beam": a light travelling round the border.
   Warm colours, thin, slow; only runs while on screen and not under reduced motion.
   The path uses the same corner radius as the box, so the beam hugs the border all the way round. */
import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useOnScreen } from './use-on-screen';

export function BorderBeam({
  size = 80, radius = 12, duration = 9, borderWidth = 1.5, colorFrom = 'var(--accent)', colorTo = '#F6C9A8',
}: { size?: number; radius?: number; duration?: number; borderWidth?: number; colorFrom?: string; colorTo?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{
        padding: borderWidth,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
      } as CSSProperties}
    >
      {on && !reduce && (
        <motion.div
          className="absolute aspect-square"
          style={{
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${radius}px)`,
            background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          } as CSSProperties}
          initial={{ offsetDistance: '0%' }}
          animate={{ offsetDistance: '100%' }}
          transition={{ repeat: Infinity, ease: 'linear', duration }}
        />
      )}
    </div>
  );
}
