'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/content';
import { BlurFade } from '@/components/ui/blur-fade';
import { MagicCard } from '@/components/ui/magic-card';
import { Safari } from '@/components/ui/safari';
import ProjectThumb from './ProjectThumb';

const MAX_TAGS = 4;

function Links({ project }: { project: Project }) {
  if (!project.demo && !project.github) return null;
  return (
    <div className="relative z-10 mt-auto flex gap-6 pt-4 text-md font-medium">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
          Live <span className="nudge-diag" aria-hidden>↗</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
          Code <span className="nudge-diag" aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

function Tags({ tech, max }: { tech: string[]; max: number }) {
  const extra = tech.length - max;
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
      {tech.slice(0, max).map((t) => <li key={t} className="tag">{t}</li>)}
      {extra > 0 && <li className="tag">+{extra}</li>}
    </ul>
  );
}

function Title({ project, big }: { project: Project; big?: boolean }) {
  return (
    <h3 className={`serif mt-1 leading-tight ${big ? 'text-3xl' : 'text-2xl'}`}>
      {/* Stretched link: the whole card opens the project page */}
      <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:z-[2] after:rounded-lg">
        {project.name}
      </Link>
    </h3>
  );
}

const Meta = ({ project }: { project: Project }) => (
  <p className="text-sm text-muted">
    {project.category}
    {project.event && <> · {project.event}</>}
  </p>
);

/* Featured: screenshot in a browser frame, highlights reveal line by line */
export function FeaturedCard({ project }: { project: Project }) {
  const host = project.demo ? new URL(project.demo).host : undefined;
  return (
    <BlurFade className="sm:col-span-2 lg:col-span-2" offset={24} blur="0px" duration={0.6}>
      <MagicCard className="focus-item card card-hover group relative grid h-full gap-6 p-4 md:grid-cols-[1.15fr_1fr] md:gap-8">
        <div className="self-start">
          <Safari url={host}>
            <div className="relative aspect-[16/10] max-h-[380px] overflow-hidden">
              {project.image && (
                <Image src={project.image} alt={`${project.name} screenshot`} fill sizes="(min-width: 1024px) 460px, 100vw" className="zoom object-cover object-top" />
              )}
            </div>
          </Safari>
        </div>
        <div className="flex flex-col px-2 pb-2">
          <Meta project={project} />
          <Title project={project} big />
          <p className="mt-2 text-muted">{project.tagline}</p>
          {project.highlights && (
            <ul className="mt-4 hidden border-t border-line text-sm text-muted md:block">
              {project.highlights.map((h, i) => (
                <BlurFade as="li" key={h.title} delay={0.25 + i * 0.08} offset={6} className="border-b border-line py-1.5">
                  {h.text}
                </BlurFade>
              ))}
            </ul>
          )}
          <Tags tech={project.tech} max={MAX_TAGS + 2} />
          <Links project={project} />
        </div>
      </MagicCard>
    </BlurFade>
  );
}

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <BlurFade className="h-full" delay={(index % 3) * 0.07}>
      <MagicCard className="focus-item card card-hover group relative grid h-full grid-rows-[auto_1fr] gap-4 p-4">
        <ProjectThumb
          project={project}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="max-h-[220px]"
        />
        <div className="flex flex-col px-2 pb-2">
          <Meta project={project} />
          <Title project={project} />
          <p className="mt-2 text-muted">{project.tagline}</p>
          <Tags tech={project.tech} max={MAX_TAGS} />
          <Links project={project} />
        </div>
      </MagicCard>
    </BlurFade>
  );
}
