import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Project } from '@/data/content';

const MAX_TAGS = 4;

export default function ProjectCard({ project, wide = false, index = 0 }: { project: Project; wide?: boolean; index?: number }) {
  const max = wide ? MAX_TAGS * 2 : MAX_TAGS;
  const extra = project.tech.length - max;
  const showHighlights = wide && !!project.highlights?.length;

  return (
    <div data-reveal className={wide ? 'sm:col-span-2' : ''} style={{ '--d': `${(index % 3) * 80}ms` } as CSSProperties}>
      <article className={`card card-hover relative grid h-full gap-8 p-6 ${showHighlights ? 'md:grid-cols-[3fr_2fr]' : ''}`}>
        <div className="flex flex-col">
          <p className="text-sm text-muted">
            {project.category}
            {project.event && <> · {project.event}</>}
          </p>
          <h3 className={`serif mt-2 leading-tight ${wide ? 'text-2xl' : 'text-xl'}`}>
            {/* Stretched link: the whole card opens the project page */}
            <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-lg">
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{project.tagline}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.tech.slice(0, max).map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
            {extra > 0 && <li className="tag">+{extra}</li>}
          </ul>

          {(project.demo || project.github) && (
            <div className="relative z-10 mt-auto flex gap-6 pt-6 text-sm font-medium">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="u-link">
                  Live ↗
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="u-link">
                  Code ↗
                </a>
              )}
            </div>
          )}
        </div>

        {showHighlights && (
          <ul className="border-t border-line pt-4 text-sm text-muted md:border-l md:border-t-0 md:pl-8 md:pt-0">
            {project.highlights!.map((h) => (
              <li key={h} className="border-b border-line py-2 last:border-b-0">{h}</li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
