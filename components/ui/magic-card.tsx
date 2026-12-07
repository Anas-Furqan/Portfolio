'use client';

/* Adapted from Magic UI "Magic Card": a warm, very faint spotlight that follows the cursor.
   Uses CSS variables (no re-renders); the glow itself is .magic::before in globals.css. */
import type { ReactNode } from 'react';

export function MagicCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`magic ${className}`} onPointerMove={onMove}>
      {children}
    </div>
  );
}
