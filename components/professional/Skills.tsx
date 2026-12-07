'use client';

import { techStack } from '@/data/content';
import { BlurFade } from '@/components/ui/blur-fade';
import { Marquee } from '@/components/ui/marquee';
import SectionHeader from './SectionHeader';

const all = Object.values(techStack).flat().map((i) => i.name);

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="wrap">
        <SectionHeader n="01" title="What I work with" />

        <dl className="border-b border-line">
          {Object.entries(techStack).map(([cat, items], i) => (
            <div
              key={cat}
              className="group relative -mx-4 grid gap-2 px-4 py-4 before:absolute before:inset-x-4 before:top-0 before:h-px before:bg-line transition-colors duration-200 ease-out hover:bg-surface sm:grid-cols-[192px_1fr] sm:gap-8"
            >
              <span aria-hidden className="absolute inset-y-3 left-0 w-0.5 origin-center scale-y-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-y-100" />
              <BlurFade as="dt" direction="left" delay={i * 0.06} offset={12} blur="0px" className="font-medium">
                {cat}
              </BlurFade>
              <BlurFade as="dd" delay={0.1 + i * 0.06} offset={0} className="measure text-muted">
                {items.map((x) => x.name).join(', ')}
              </BlurFade>
            </div>
          ))}
        </dl>

        <div className="mt-8 text-sm text-muted" aria-hidden>
          <Marquee duration={70}>
            {all.map((n) => (
              <span key={n} className="whitespace-nowrap">{n}</span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
