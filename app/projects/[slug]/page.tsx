import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SkipLink from '@/components/SkipLink';
import Footer from '@/components/Footer';
import { getProject, projects, type Project } from '@/data/content';
import { PageTransition } from '@/components/ui/page-transition';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { BlurFade } from '@/components/ui/blur-fade';
import { TextEffect } from '@/components/ui/text-effect';
import { Safari } from '@/components/ui/safari';
import ProjectGallery from '@/components/professional/ProjectGallery';

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  const description = [p.tagline, p.event, p.award].filter(Boolean).join(' · ');
  return {
    title: `${p.name}: ${p.tagline.replace(/\.$/, '')}`,
    description,
    alternates: { canonical: `/projects/${p.id}` },
    openGraph: { title: `${p.name} — Anas Furqan`, description, url: `/projects/${p.id}`, images: [p.image ?? '/opengraph-image.png'] },
  };
}

function MetaList({ p }: { p: Project }) {
  const when = [p.timeline, p.year].filter((v, i, a) => v && !(i === 1 && a[0]?.includes(v))).join(' · ');
  const rows = [
    { k: 'Role', v: p.role },
    { k: p.timeline ? 'Timeline' : 'Year', v: when },
    { k: 'Team', v: p.team },
    { k: 'Context', v: p.event },
    { k: 'Award', v: p.award },
  ].filter((r) => r.v);
  if (!rows.length) return null;
  return (
    <dl className="border-b border-line text-md">
      {rows.map((r, i) => (
        <BlurFade key={r.k} inView={false} delay={0.3 + i * 0.06} offset={6} className="grid grid-cols-[96px_1fr] gap-4 border-t border-line py-3">
          <dt className="text-muted">{r.k}</dt>
          <dd>{r.v}</dd>
        </BlurFade>
      ))}
    </dl>
  );
}

function ProjectLinks({ p, size }: { p: Project; size?: 'sm' }) {
  if (!p.demo && !p.github) return null;
  const sm = size === 'sm' ? ' btn-sm' : '';
  return (
    <div className="flex flex-wrap gap-3">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className={`btn-primary${sm}`}>
          Live site <ArrowUpRight size={16} aria-hidden className="nudge-diag" />
        </a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className={`btn-outline btn-fill${sm}`}>
          Code <ArrowUpRight size={16} aria-hidden className="nudge-diag" />
        </a>
      )}
    </div>
  );
}

function SubHeading({ children }: { children: string }) {
  return (
    <TextEffect as="h2" className="serif mb-5 text-3xl">
      {children}
    </TextEffect>
  );
}

function Neighbour({ p, dir }: { p: Project; dir: 'prev' | 'next' }) {
  const next = dir === 'next';
  return (
    <Link
      href={`/projects/${p.id}`}
      className={`card card-hover group flex items-center gap-4 p-3 ${next ? 'flex-row-reverse text-right' : ''}`}
    >
      <span className="relative block aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md border border-line bg-bg sm:w-36">
        {p.image && <Image src={p.image} alt="" fill sizes="144px" className="zoom object-cover object-top" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`flex items-center gap-1 text-sm text-muted ${next ? 'justify-end' : ''}`}>
          {!next && <ArrowLeft size={14} aria-hidden />}
          {next ? 'Next project' : 'Previous project'}
          {next && <ArrowRight size={14} aria-hidden className="nudge-x" />}
        </span>
        <span className="serif mt-1 block text-2xl leading-tight">{p.name}</span>
      </span>
    </Link>
  );
}

export default function ProjectPage({ params }: Props) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.id === p.id);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const host = p.demo ? new URL(p.demo).host : `${p.id}`;
  const overview = p.overview?.length ? p.overview : [p.description];
  const images = [p.image, ...(p.gallery ?? [])].filter(Boolean) as string[];

  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Navbar />
      <PageTransition id="main">
        <article className="wrap pb-[var(--section-y)] pt-[calc(var(--nav-h)+clamp(16px,4vh,48px))]">
          <BlurFade inView={false} offset={6}>
            <Link href="/#projects" className="u-link inline-flex items-center gap-2 text-sm text-muted">
              <ArrowLeft size={16} aria-hidden className="nudge-x" /> All projects
            </Link>
          </BlurFade>

          {/* Header: intro | meta, then the screenshot full width (on mobile the meta drops below it) */}
          <div className="mt-[clamp(16px,3vh,32px)] grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
            <header>
              <BlurFade inView={false} delay={0.05} offset={6}>
                <p className="text-sm text-muted">
                  {p.category}
                  {p.event && <> · {p.event}</>}
                </p>
              </BlurFade>
              <TextEffect
                as="h1"
                inView={false}
                delay={0.1}
                className="serif mt-2 text-[clamp(40px,min(6vw,9vh),80px)] font-semibold leading-[0.95] tracking-[-0.03em]"
              >
                {p.name}
              </TextEffect>
              <BlurFade inView={false} delay={0.2}>
                <p className="measure mt-4 text-lg text-muted">{p.tagline}</p>
              </BlurFade>
              <BlurFade inView={false} delay={0.28} className="mt-6">
                <ProjectLinks p={p} />
              </BlurFade>
            </header>

            <div className="order-3 lg:order-2">
              <MetaList p={p} />
            </div>

            {p.image && (
              <BlurFade inView={false} delay={0.35} offset={24} blur="0px" duration={0.6} className="order-2 lg:order-3 lg:col-span-2">
                <Safari url={host}>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={p.image}
                      alt={`${p.name} screenshot`}
                      fill
                      priority
                      sizes="(min-width: 1280px) 1200px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </Safari>
              </BlurFade>
            )}
          </div>

          {/* Body: overview + highlights | sticky built-with and links; gallery under the left column */}
          <div className="mt-[var(--section-y)] grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
            <div className="space-y-12 lg:col-start-1">
              <section>
                <SubHeading>Overview</SubHeading>
                <div className="measure space-y-4 text-lg">
                  {overview.map((para, k) => (
                    <BlurFade key={k} delay={k * 0.08} as="p">
                      {para}
                    </BlurFade>
                  ))}
                </div>
              </section>

              {p.highlights?.length ? (
                <section>
                  <SubHeading>Highlights</SubHeading>
                  <ol className="border-b border-line">
                    {p.highlights.map((h, k) => (
                      <BlurFade
                        as="li"
                        key={h.title}
                        delay={k * 0.08}
                        offset={6}
                        className="grid grid-cols-[48px_1fr] gap-4 border-t border-line py-4"
                      >
                        <span className="pt-0.5 font-mono text-sm tabular-nums text-muted">{String(k + 1).padStart(2, '0')}</span>
                        <span>
                          <span className="block font-semibold">{h.title}</span>
                          <span className="mt-1 block text-muted">{h.text}</span>
                        </span>
                      </BlurFade>
                    ))}
                  </ol>
                </section>
              ) : null}
            </div>

            <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="space-y-8 lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
                <section>
                  <h2 className="serif mb-4 text-2xl">Built with</h2>
                  <ul className="flex flex-wrap gap-2">
                    {p.tech.map((t, k) => (
                      <BlurFade as="li" key={t} delay={k * 0.03} offset={4} className="tag">
                        {t}
                      </BlurFade>
                    ))}
                  </ul>
                </section>
                {(p.demo || p.github) && (
                  <section className="border-t border-line pt-6">
                    <h2 className="serif mb-4 text-2xl">Links</h2>
                    <ul className="space-y-2 text-md font-medium">
                      {p.demo && (
                        <li>
                          <a href={p.demo} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
                            Live site <span className="nudge-diag" aria-hidden>↗</span>
                          </a>
                          <span className="ml-2 text-sm font-normal text-muted">{host}</span>
                        </li>
                      )}
                      {p.github && (
                        <li>
                          <a href={p.github} target="_blank" rel="noreferrer" className="u-link inline-flex items-center gap-1">
                            Code <span className="nudge-diag" aria-hidden>↗</span>
                          </a>
                          <span className="ml-2 text-sm font-normal text-muted">GitHub</span>
                        </li>
                      )}
                    </ul>
                  </section>
                )}
              </div>
            </aside>

            {images.length > 1 && (
              <section className="lg:col-start-1">
                <SubHeading>Gallery</SubHeading>
                <ProjectGallery images={images} name={p.name} />
              </section>
            )}
          </div>

          <nav aria-label="More projects" className="mt-[var(--section-y)] grid gap-4 border-t border-line pt-8 md:grid-cols-2">
            <Neighbour p={prev} dir="prev" />
            <Neighbour p={next} dir="next" />
          </nav>
        </article>
      </PageTransition>
      <Footer compact />
    </>
  );
}
