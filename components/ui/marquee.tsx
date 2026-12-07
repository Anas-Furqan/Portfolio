'use client';

/* Adapted from Magic UI "Marquee" + "Progressive Blur": one slow row, edges fade and blur,
   pauses on hover and when off-screen; static under reduced motion (CSS). */
import { useRef, type ReactNode } from 'react';
import { useOnScreen } from './use-on-screen';

function EdgeBlur({ side }: { side: 'left' | 'right' }) {
  const dir = side === 'left' ? 'to right' : 'to left';
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-y-0 z-10 w-16 ${side === 'left' ? 'left-0' : 'right-0'}`}>
      {[1, 2, 4].map((b, i) => (
        <div
          key={b}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${b}px)`,
            WebkitBackdropFilter: `blur(${b}px)`,
            maskImage: `linear-gradient(${dir}, #000 ${i * 25}%, transparent ${40 + i * 25}%)`,
            WebkitMaskImage: `linear-gradient(${dir}, #000 ${i * 25}%, transparent ${40 + i * 25}%)`,
          }}
        />
      ))}
    </div>
  );
}

export function Marquee({ children, duration = 60 }: { children: ReactNode; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className="marquee group relative flex overflow-hidden"
      data-paused={on ? undefined : ''}
      style={{
        maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
        ['--marquee-d' as string]: `${duration}s`,
      }}
    >
      <EdgeBlur side="left" />
      {[0, 1].map((i) => (
        <div key={i} className="marquee-track flex shrink-0 items-center gap-8 pr-8" aria-hidden={i === 1 || undefined}>
          {children}
        </div>
      ))}
      <EdgeBlur side="right" />
    </div>
  );
}
