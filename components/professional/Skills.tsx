import type React from 'react';
import { techStack } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: 'var(--bg-elevated)' }}>
      <div className="wrap">
        <p className="label mb-3" data-reveal>Skills</p>
        <h2 className="heading mb-10" data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>What I work with</h2>

        <dl data-reveal className="card divide-y px-5" style={{ borderColor: 'var(--line)' }}>
          {Object.entries(techStack).map(([cat, items]) => (
            <div key={cat} className="grid gap-3 py-5 sm:grid-cols-[160px_1fr] sm:items-baseline" style={{ borderColor: 'var(--line)' }}>
              <dt className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                <span className="h-4 w-1 rounded-full" style={{ background: 'var(--accent-solid)' }} aria-hidden />
                {cat}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li key={item.name} className="chip">{item.name}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
