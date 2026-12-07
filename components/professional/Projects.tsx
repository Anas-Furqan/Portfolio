'use client';

import type React from 'react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { projects } from '@/data/content';
import ProjectCard from './ProjectCard';

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

export default function Projects() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="section-pad">
      <div className="wrap">
        <p className="label mb-3" data-reveal>Projects</p>
        <h2 className="heading mb-10" data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>Selected work</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} wide={i === 0} index={i} />
          ))}
          {showMore && more.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        {more.length > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="btn-ghost"
              aria-expanded={showMore}
            >
              {showMore ? 'Show fewer' : `Show ${more.length} more`}
              <ChevronDown size={16} className={showMore ? 'rotate-180' : ''} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
