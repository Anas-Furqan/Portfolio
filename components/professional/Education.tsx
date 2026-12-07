'use client';

import { FileText } from 'lucide-react';
import { education, experiences } from '@/data/content';
import { useUrlModal } from '@/lib/useUrlModal';

export default function Education() {
  const { open } = useUrlModal('cert');

  return (
    <section id="experience" className="section-pad">
      <div className="wrap">
        <p className="label mb-3">Background</p>
        <h2 className="heading mb-10">Experience & education</h2>

        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h3 className="mb-2 text-sm font-semibold" style={{ color: 'var(--ink-3)' }}>Experience</h3>
            <ol>
              {experiences.map((exp) => (
                <li key={`${exp.org}-${exp.role}`} className="border-b py-5 last:border-b-0" style={{ borderColor: 'var(--line)' }}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <p className="font-semibold">{exp.role}</p>
                    <p className="shrink-0 font-mono text-xs" style={{ color: 'var(--ink-3)' }}>{exp.period}</p>
                  </div>
                  <p className="mt-0.5 text-sm" style={{ color: 'var(--accent)' }}>
                    {exp.org} <span style={{ color: 'var(--ink-3)' }}>· {exp.type}</span>
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: 'var(--ink-2)' }}>
                    {exp.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold" style={{ color: 'var(--ink-3)' }}>Education</h3>
            <ol>
              {education.map((edu) => (
                <li key={edu.institution} className="border-b py-5 last:border-b-0" style={{ borderColor: 'var(--line)' }}>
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
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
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
