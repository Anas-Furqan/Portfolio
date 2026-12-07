'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { projects } from '@/data/content';
import ProjectCard, { FeaturedCard } from './ProjectCard';
import SectionHeader from './SectionHeader';

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

export default function Projects() {
  const [showMore, setShowMore] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="section-pad">
      <div className="wrap">
        <SectionHeader n="02" title="Selected work" />

        <div className="focus-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeaturedCard project={featured[0]} />
          {featured.slice(1).map((p, i) => <ProjectCard key={p.id} project={p} index={i + 1} />)}
          <AnimatePresence>
            {showMore &&
              more.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : i * 0.07, ease: 'easeOut' }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>

        {more.length > 0 && (
          <div className="mt-8">
            <button type="button" onClick={() => setShowMore((v) => !v)} className="btn-outline btn-fill" aria-expanded={showMore}>
              {showMore ? 'Show fewer' : `Show ${more.length} more`}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showMore ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
