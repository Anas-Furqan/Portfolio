import Image from 'next/image';
import type { Project } from '@/data/content';

/* 16:10 screenshot, or the project name set in the serif when there is no image. Zooms with a parent .group on hover. */
export default function ProjectThumb({
  project, sizes, priority = false, large = false, className = '',
}: { project: Project; sizes: string; priority?: boolean; large?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          sizes={sizes}
          priority={priority}
          className="zoom object-cover object-top"
        />
      ) : (
        <div className="zoom flex h-full items-center justify-center p-6" aria-hidden>
          <span className={`serif text-center leading-none ${large ? 'text-5xl' : 'text-3xl'}`}>{project.name}</span>
        </div>
      )}
    </div>
  );
}
