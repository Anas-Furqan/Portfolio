import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Project } from '@/data/content';

const MAX_TAGS = 4;

export default function ProjectCard({ project, wide = false, index = 0 }: { project: Project; wide?: boolean; index?: number }) {
  const max = wide ? MAX_TAGS * 2 : MAX_TAGS;
  const extra = project.tech.length - max;
  return (
    <div data-reveal className={wide ? 'sm:col-span-2' : ''} style={{ '--d': `${(index % 3) * 80}ms` } as CSSProperties}>
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      {wide && project.demo && (
        <div className="flex items-center gap-3 border-b px-5 py-2.5" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }} aria-hidden>
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: i === 0 ? 'var(--accent-solid)' : 'var(--line-strong)' }} />
            ))}
          </span>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-3)' }}>{new URL(project.demo).host}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
      <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
        {project.category}
        {project.event && <> · {project.event}</>}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
        {/* Stretched link: whole card opens the project page */}
        <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-[14px]">
          {project.name}
        </Link>
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        {project.tagline}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.tech.slice(0, max).map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
        {extra > 0 && <li className="chip">+{extra}</li>}
      </ul>

      {(project.demo || project.github) && (
        <div className="relative z-10 mt-auto flex gap-4 pt-5 text-sm font-medium">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--accent)' }}>
              Live <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--ink-2)' }}>
              <Github size={14} aria-hidden /> Code
            </a>
          )}
        </div>
      )}
      </div>
    </article>
    </div>
  );
}
