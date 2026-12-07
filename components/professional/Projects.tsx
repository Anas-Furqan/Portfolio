'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { projects } from '@/data/content';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

export default function Projects() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="section-pad">
      <div className="wrap">
        <SectionHeader n="02" title="Selected work" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} wide={i === 0} index={i} />
          ))}
          {showMore && more.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        {more.length > 0 && (
          <div className="mt-12">
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="btn-outline"
              aria-expanded={showMore}
            >
              {showMore ? 'Show fewer' : `Show ${more.length} more`}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showMore ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
