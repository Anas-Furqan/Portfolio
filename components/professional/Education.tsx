'use client';

import type { CSSProperties } from 'react';
import { education, leadership, work, type Org } from '@/data/content';
import { useUrlModal } from '@/lib/useUrlModal';
import SectionHeader from './SectionHeader';

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute h-2 w-2 rounded-full bg-fg ${className}`} />
);

/* One org, its roles on a thin vertical timeline */
function OrgBlock({ o, delay }: { o: Org; delay: number }) {
  return (
    <li data-reveal className="border-t border-line py-6" style={{ '--d': `${delay}ms` } as CSSProperties}>
      <h4 className="text-xl font-semibold leading-snug">{o.org}</h4>
      {o.meta && <p className="text-md text-muted">{o.meta}</p>}

      <ol className="relative ml-1 mt-4 border-l border-line pl-6">
        {o.roles.map((r) => (
          <li key={r.title} className="relative pb-4 last:pb-0">
            <Dot className="-left-[28.5px] top-2" />
            <p className="font-medium leading-snug">{r.title}</p>
            <p className="text-md text-muted">
              {r.type && <>{r.type} · </>}
              {r.period}
              {r.current && <> · Current</>}
            </p>
            {r.note && <p className="measure mt-1 text-md text-muted">{r.note}</p>}
          </li>
        ))}
      </ol>
    </li>
  );
}

function Group({ title, orgs }: { title: string; orgs: Org[] }) {
  return (
    <div>
      <h3 className="serif mb-6 text-2xl">{title}</h3>
      <ul className="border-b border-line">
        {orgs.map((o, i) => <OrgBlock key={o.org} o={o} delay={i * 70} />)}
      </ul>
    </div>
  );
}

export default function Education() {
  const { open } = useUrlModal('cert');

  return (
    <section id="experience" className="section-pad">
      <div className="wrap">
        <SectionHeader n="04" title="Experience & education" />

        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <Group title="Work" orgs={work} />
          <Group title="Leadership" orgs={leadership} />
        </div>

        <h3 className="serif mb-6 mt-16 text-2xl md:mt-24">Education</h3>
        <ol className="grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((edu, i) => (
            <li
              key={edu.institution}
              data-reveal
              className="relative flex flex-col border-t border-line pr-8 pt-6"
              style={{ '--d': `${i * 70}ms` } as CSSProperties}
            >
              <Dot className="-top-[4.5px] left-0" />
              <p className="font-medium leading-snug">{edu.degree}</p>
              <p className="mt-1 text-md">{edu.institution}</p>
              <p className="mt-1 text-md text-muted">{edu.period}</p>
              {edu.note && <p className="text-md text-muted">{edu.note}</p>}
              {edu.certId && (
                <button type="button" onClick={() => open(edu.certId!)} className="u-link mt-auto self-start pt-4 text-md font-medium">
                  View certificate
                </button>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
