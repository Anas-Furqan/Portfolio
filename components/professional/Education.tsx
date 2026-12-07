'use client';

import type { CSSProperties } from 'react';
import { FileText } from 'lucide-react';
import { education, leadership, work, type Org } from '@/data/content';
import { useUrlModal } from '@/lib/useUrlModal';

const initials = (name: string) =>
  name.replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/* LinkedIn-style: one org header, its roles on a vertical timeline */
function OrgBlock({ o, delay }: { o: Org; delay: number }) {
  const multi = o.roles.length > 1;
  return (
    <li data-reveal style={{ '--d': `${delay}ms` } as CSSProperties}>
     <div className="card card-lift p-5">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold"
          style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}
          aria-hidden
        >
          {initials(o.org)}
        </span>
        <div className="min-w-0">
          <h4 className="font-semibold leading-snug">{o.org}</h4>
          {o.meta && <p className="text-sm" style={{ color: 'var(--ink-3)' }}>{o.meta}</p>}
        </div>
      </div>

      <ol className={`mt-4 ${multi ? 'relative ml-[19px] border-l pl-6' : 'pl-[52px]'}`} style={{ borderColor: 'var(--line-strong)' }}>
        {o.roles.map((r) => (
          <li key={r.title} className="relative pb-4 last:pb-0">
            {multi && (
              <span
                aria-hidden
                className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full"
                style={{
                  background: r.current ? 'var(--accent-solid)' : 'var(--bg-card)',
                  border: '2px solid var(--accent-solid)',
                }}
              />
            )}
            <p className="font-medium leading-snug">{r.title}</p>
            <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--ink-3)' }}>
              {r.type && <>{r.type} · </>}
              {r.period}
              {r.current && (
                <span className="ml-2 rounded px-1.5 py-px" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>
                  Current
                </span>
              )}
            </p>
            {r.note && <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-2)' }}>{r.note}</p>}
          </li>
        ))}
      </ol>
     </div>
    </li>
  );
}

function Group({ title, orgs }: { title: string; orgs: Org[] }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}>
        {title}
      </h3>
      <ul className="space-y-4">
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
        <div data-reveal>
          <p className="label mb-3">Background</p>
          <h2 className="heading mb-10">Experience & education</h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <div className="space-y-10">
            <Group title="Work" orgs={work} />
            <Group title="Leadership" orgs={leadership} />
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}>
              Education
            </h3>
            <ol className="relative ml-1.5 border-l pl-6" style={{ borderColor: 'var(--line-strong)' }}>
              {education.map((edu, i) => (
                <li key={edu.institution} className="relative pb-8 last:pb-0" data-reveal style={{ '--d': `${i * 70}ms` } as CSSProperties}>
                  <span
                    aria-hidden
                    className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full"
                    style={{ background: i === 0 ? 'var(--accent-solid)' : 'var(--bg-base)', border: '2px solid var(--accent-solid)' }}
                  />
                  <p className="font-semibold leading-snug">{edu.degree}</p>
                  <p className="mt-0.5 text-sm" style={{ color: 'var(--ink-2)' }}>{edu.institution}</p>
                  <p className="mt-1 font-mono text-xs" style={{ color: 'var(--ink-3)' }}>
                    {edu.period}
                    {edu.note && <> · {edu.note}</>}
                  </p>
                  {edu.certId && (
                    <button
                      type="button"
                      onClick={() => open(edu.certId!)}
                      className="u-link mt-2 inline-flex items-center gap-1.5 text-sm font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      <FileText size={14} aria-hidden /> View certificate
                    </button>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
