'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { useReveal } from '@/components/ui/use-reveal';
import { DrawLine } from '@/components/ui/draw-line';
import { education, leadership, work, type Org, type Role } from '@/data/content';
import { useUrlModal } from '@/lib/useUrlModal';
import { BlurFade } from '@/components/ui/blur-fade';
import SectionHeader from './SectionHeader';

/* One role: its dot fills and the text slides in once the scroll reaches it */
function RoleItem({ r }: { r: Role }) {
  const ref = useRef<HTMLLIElement>(null);
  const { show: on, reduce } = useReveal(ref, { margin: '0px 0px -12% 0px' });
  return (
    <li ref={ref} className="relative">
      <span
        aria-hidden
        className={`absolute -left-6 top-2 h-2 w-2 -translate-x-[3.5px] rounded-full border border-fg transition-colors duration-300 ease-out ${
          on ? 'bg-fg' : 'bg-bg'
        } ${r.current && on ? 'pulse' : ''}`}
      />
      <motion.div
        data-reveal=""
        initial={false}
        animate={on ? { opacity: [0, 1], y: [12, 0] } : undefined}
        transition={{ duration: reduce ? 0 : 0.5, ease: 'easeOut' }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="font-medium leading-snug">{r.title}</p>
          <p className="text-sm text-muted">
            {r.type && <>{r.type} · </>}
            {r.period}
            {r.current && <> · Current</>}
          </p>
        </div>
        {r.note && <p className="measure mt-1 text-sm text-muted">{r.note}</p>}
      </motion.div>
    </li>
  );
}

/* Aceternity "Tracing Beam" / "Timeline": the line fills in --accent as you scroll through the column */
function Group({ title, orgs }: { title: string; orgs: Org[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });

  return (
    <div>
      <h3 className="serif mb-3 text-2xl">{title}</h3>
      <div ref={ref} className="relative pl-6">
        <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line" />
        {!reduce && (
          <motion.span aria-hidden className="absolute bottom-2 left-0 top-2 w-px origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
        )}
        <div className="space-y-4">
          {orgs.map((o) => (
            <div key={o.org}>
              <h4 className="text-lg font-semibold leading-snug">
                {o.org}
                {o.meta && <span className="ml-2 text-sm font-normal text-muted">{o.meta}</span>}
              </h4>
              <ol className="mt-1.5 space-y-2.5">
                {o.roles.map((r) => <RoleItem key={r.title} r={r} />)}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Education() {
  const { open } = useUrlModal('cert');

  return (
    <section id="experience" className="section-pad">
      <div className="wrap">
        <SectionHeader n="01" title="Experience & education" />

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Group title="Work" orgs={work} />
          <Group title="Leadership" orgs={leadership} />
        </div>

        <h3 className="serif mb-3 mt-[clamp(24px,4vh,48px)] text-2xl">Education</h3>
        <div className="relative">
          <DrawLine className="absolute inset-x-0 top-0 hidden sm:block" />
          <ol className="grid gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {education.map((edu, i) => (
              <BlurFade
                as="li"
                key={edu.institution}
                delay={0.35 + i * 0.08}
                className="relative flex flex-col border-t border-line pr-8 pt-3 sm:border-t-0"
              >
                <span aria-hidden className="absolute -top-[4.5px] left-0 h-2 w-2 rounded-full bg-fg" />
                <p className="font-medium leading-snug">{edu.degree}</p>
                <p className="mt-1 text-md">{edu.institution}</p>
                <p className="text-sm text-muted">{edu.period}</p>
                {edu.note && <p className="text-sm text-muted">{edu.note}</p>}
                {edu.certId && (
                  <motion.span layoutId={`morph-edu-${edu.certId}`} style={{ borderRadius: 4 }} className="mt-auto self-start pt-1">
                    <button type="button" onClick={() => open(edu.certId!, `edu-${edu.certId}`)} className="u-link text-md font-medium">
                      View certificate
                    </button>
                  </motion.span>
                )}
              </BlurFade>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
