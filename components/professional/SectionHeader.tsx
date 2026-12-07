'use client';

import { TextEffect } from '@/components/ui/text-effect';
import { BlurFade } from '@/components/ui/blur-fade';

/* Hairline rule, muted number and one serif heading on a single line; compact so the section's
   content fits the same screen. Heading words reveal with TextEffect. */
export default function SectionHeader({ n, title, intro }: { n: string; title: string; intro?: string }) {
  return (
    <header className="mb-[clamp(24px,4vh,48px)] border-t border-line pt-4">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div className="flex items-baseline gap-4">
          <span className="text-sm tabular-nums text-muted">{n}</span>
          <TextEffect as="h2" className="h-section">{title}</TextEffect>
        </div>
        {intro && (
          <BlurFade delay={0.2}>
            <p className="measure text-muted md:pb-2">{intro}</p>
          </BlurFade>
        )}
      </div>
    </header>
  );
}
