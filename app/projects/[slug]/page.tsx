import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getProject, projects } from '@/data/content';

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
      <Navbar />
      <main className="wrap max-w-3xl pb-20 pt-28 md:pt-32">
        <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm hover:underline" style={{ color: 'var(--ink-2)' }}>
          <ArrowLeft size={15} aria-hidden /> All projects
        </Link>

        <p className="mt-8 font-mono text-xs" style={{ color: 'var(--ink-3)' }}>
          {p.category}
          {p.event && <> · {p.event}</>}
          {p.role && <> · {p.role}</>}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{p.name}</h1>
        <p className="subheading mt-3">{p.tagline}</p>

        {(p.demo || p.github) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary">
                Live site <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <Github size={16} aria-hidden /> Source
              </a>
            )}
          </div>
        )}

        {p.image && (
          <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-xl border" style={{ borderColor: 'var(--line)' }}>
            <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover object-top" />
          </div>
        )}

        <p className="mt-10 leading-relaxed" style={{ color: 'var(--ink-2)' }}>{p.description}</p>

        {p.highlights && (
          <>
            <h2 className="mt-10 text-sm font-semibold">Highlights</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5" style={{ color: 'var(--ink-2)' }}>
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </>
        )}

        <h2 className="mt-10 text-sm font-semibold">Built with</h2>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </main>
      <Footer />
    </>
  );
}
