import { techStack } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="wrap">
        <SectionHeader n="01" title="What I work with" />

        <dl data-reveal className="border-b border-line">
          {Object.entries(techStack).map(([cat, items]) => (
            <div key={cat} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[192px_1fr] sm:gap-8">
              <dt className="font-medium">{cat}</dt>
              <dd className="measure text-muted">{items.map((i) => i.name).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
