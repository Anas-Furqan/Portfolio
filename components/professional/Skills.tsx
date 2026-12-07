import { techStack } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: 'var(--bg-elevated)' }}>
      <div className="wrap">
        <p className="label mb-3">Skills</p>
        <h2 className="heading mb-10">What I work with</h2>

        <dl className="card divide-y px-5" style={{ borderColor: 'var(--line)' }}>
          {Object.entries(techStack).map(([cat, items]) => (
            <div key={cat} className="grid gap-3 py-5 sm:grid-cols-[160px_1fr] sm:items-baseline" style={{ borderColor: 'var(--line)' }}>
              <dt className="text-sm font-semibold">{cat}</dt>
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
