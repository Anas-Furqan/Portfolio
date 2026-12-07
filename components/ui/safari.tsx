/* Simplified from Magic UI "Safari": a plain browser frame in our palette (no SVG chrome, no colours). */
import type { ReactNode } from 'react';

export function Safari({ url, children }: { url?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex h-8 items-center gap-4 border-b border-line px-4" aria-hidden>
        <span className="flex gap-2">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />)}
        </span>
        {url && (
          <span className="mx-auto max-w-[60%] truncate rounded-full bg-bg px-4 text-xs leading-5 text-muted">{url}</span>
        )}
        <span className="w-8" />
      </div>
      {children}
    </div>
  );
}
