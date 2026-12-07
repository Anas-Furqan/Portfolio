import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getProject, projects } from '@/data/content';
import ProjectThumb from '@/components/professional/ProjectThumb';
import { PageTransition } from '@/components/ui/page-transition';
import { ScrollProgress } from '@/components/ui/scroll-progress';

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.tagline,
    alternates: { canonical: `/projects/${p.id}` },
    openGraph: { title: `${p.name} — Anas Furqan`, description: p.tagline, url: `/projects/${p.id}`, images: ['/opengraph-image.png'] },
  };
}

export default function ProjectPage({ params }: Props) {
  const p = getProject(params.slug);
  if (!p) notFound();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <PageTransition>
      <div className="wrap max-w-3xl pb-24 pt-32 md:pt-40">
        <Link href="/#projects" className="u-link inline-flex items-center gap-2 text-sm text-muted">
          <ArrowLeft size={16} aria-hidden /> All projects
        </Link>

        <p className="mt-12 text-sm text-muted">
          {p.category}
          {p.event && <> · {p.event}</>}
          {p.role && <> · {p.role}</>}
        </p>
        <h1 className="serif mt-2 text-4xl leading-none md:text-5xl">{p.name}</h1>
        <p className="measure mt-4 text-lg text-muted">{p.tagline}</p>

        {(p.demo || p.github) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary">
                Live site <ArrowUpRight size={16} aria-hidden className="nudge-x" />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="btn-outline">
                <Github size={16} aria-hidden /> Source
              </a>
            )}
          </div>
        )}

        <div className="mt-12">
          <ProjectThumb project={p} sizes="(min-width: 768px) 720px, 100vw" priority large />
        </div>

        <p className="measure mt-12 text-lg">{p.description}</p>

        {p.highlights && (
          <>
            <h2 className="serif mt-12 text-2xl">Highlights</h2>
            <ul className="measure mt-4 border-b border-line text-muted">
              {p.highlights.map((h) => <li key={h} className="border-t border-line py-2">{h}</li>)}
            </ul>
          </>
        )}

        <h2 className="serif mt-12 text-2xl">Built with</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      </div>
      </PageTransition>
      <Footer />
    </>
  );
}
