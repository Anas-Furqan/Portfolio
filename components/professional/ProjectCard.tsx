import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Project } from '@/data/content';
import ProjectThumb from './ProjectThumb';

const MAX_TAGS = 4;

export default function ProjectCard({ project, wide = false, index = 0 }: { project: Project; wide?: boolean; index?: number }) {
  const max = wide ? MAX_TAGS * 2 : MAX_TAGS;
  const extra = project.tech.length - max;

  return (
    <div data-reveal className={wide ? 'sm:col-span-2' : ''} style={{ '--d': `${(index % 3) * 70}ms` } as CSSProperties}>
      <article className={`card card-hover group relative grid h-full gap-6 p-4 ${wide ? 'md:grid-cols-2 md:gap-8' : 'grid-rows-[auto_1fr]'}`}>
        <ProjectThumb
          project={project}
          sizes={wide ? '(min-width: 1024px) 560px, (min-width: 640px) 100vw, 100vw' : '(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw'}
          className={wide ? 'md:aspect-auto md:h-full md:min-h-[320px]' : ''}
        />

        <div className="flex flex-col px-2 pb-2">
          <p className="text-sm text-muted">
            {project.category}
            {project.event && <> · {project.event}</>}
          </p>
          <h3 className={`serif mt-2 leading-tight ${wide ? 'text-3xl' : 'text-2xl'}`}>
            {/* Stretched link: the whole card opens the project page */}
            <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-lg">
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{project.tagline}</p>

          {wide && project.highlights && (
            <ul className="mt-4 hidden border-t border-line text-md text-muted md:block">
              {project.highlights.map((h) => (
                <li key={h} className="border-b border-line py-2">{h}</li>
              ))}
            </ul>
          )}

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.tech.slice(0, max).map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
            {extra > 0 && <li className="tag">+{extra}</li>}
          </ul>

          {(project.demo || project.github) && (
            <div className="relative z-10 mt-auto flex gap-6 pt-6 text-md font-medium">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
                  Live <span className="nudge-x" aria-hidden>↗</span>
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
                  Code <span className="nudge-x" aria-hidden>↗</span>
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
