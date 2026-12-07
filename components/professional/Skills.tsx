import { techStack } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: 'var(--bg-elevated)' }}>
      <div className="wrap">
        <p className="label mb-3">Skills</p>
        <h2 className="heading mb-10">What I work with</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(techStack).map(([cat, items]) => (
            <div key={cat} className="card p-5">
              <h3 className="mb-3 text-sm font-semibold">{cat}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li key={item.name} className="chip">{item.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
