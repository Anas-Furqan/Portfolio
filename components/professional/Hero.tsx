'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/content';
import { BlurFade } from '@/components/ui/blur-fade';
import { SplitText } from '@/components/ui/split-text';
import { Sparkles } from '@/components/ui/sparkles';
import { Magnetic } from '@/components/ui/magnetic';
import { NumberTicker } from '@/components/ui/number-ticker';
import { BorderBeam } from '@/components/ui/border-beam';
import { Spotlight } from '@/components/ui/spotlight';
import { DrawLine } from '@/components/ui/draw-line';
import { useReveal } from '@/components/ui/use-reveal';

/* Terminal-style typing line under the name */
function useTypewriter(words: string[], speed = 75, pause = 1800) {
  // Starts with the first role so the server HTML (and no-JS) shows it; then types/deletes as usual
  const [text, setText] = useState(words[0]);
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    const word = words[wi];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text.length < word.length) t = setTimeout(() => setText(word.slice(0, text.length + 1)), speed);
    else if (!deleting) t = setTimeout(() => setDeleting(true), pause);
    else if (text.length > 0) t = setTimeout(() => setText(word.slice(0, text.length - 1)), speed / 2.5);
    else {
      setDeleting(false);
      setWi((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(t);
  }, [text, deleting, wi, words, speed, pause]);

  return text;
}

/* Final values are in the server HTML; "2nd" is an ordinal, so it only fades in (no count-up) */
const stats: { v: number; s: string; l: string; count?: false }[] = [
  { v: 5, s: '+', l: 'Hackathons' },
  { v: 10, s: '+', l: 'Projects shipped' },
  { v: 100, s: '%', l: 'Merit scholarship' },
  { v: 2, s: 'nd', l: 'Position, BIEK Karachi', count: false },
];

const socials = [
  { href: personalInfo.github, Icon: Github, label: 'GitHub', external: true },
  { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Email', external: false },
];

/* Keep names like FAST-NUCES on one line (U+2011 non-breaking hyphen) */
const nobreak = (t: string) => t.replace(/FAST-NUCES/g, 'FAST\u2011NUCES');

/* Stat cell borders: hairlines between cells, first cell of each row flush with the page edge */
const statCell = [
  'pl-0',
  'border-l pl-6',
  'border-t pl-0 sm:border-l sm:border-t-0 sm:pl-6',
  'border-l border-t pl-6 sm:border-t-0',
];

function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const { show, reduce } = useReveal(ref, { inView: false });
  return (
    <div className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:w-auto lg:max-w-none">
      <Spotlight className="-inset-16 lg:-inset-28" />
      {/* Photo, its border and the beam share one box and radius; the frame is the same box moved 14px right and down */}
      <figure className="group relative aspect-[4/5] w-full lg:h-[min(68vh,600px)] lg:w-auto">
        <motion.div
          aria-hidden
          data-reveal=""
          className="absolute inset-0"
          initial="ssr"
          animate={show ? { opacity: [0, 1] } : undefined}
          transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.7, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl border border-fg transition-transform duration-300 ease-out lg:translate-x-[14px] lg:translate-y-[14px] lg:group-hover:translate-x-[18px] lg:group-hover:translate-y-[18px]" />
        </motion.div>
        <motion.div
          ref={ref}
          data-reveal="clip"
          className="noise absolute inset-0 overflow-hidden rounded-xl border border-line bg-surface"
          style={{ '--noise-o': 0.05 } as CSSProperties}
          initial="ssr"
          animate={show ? { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] } : undefined}
          transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.15, ease: 'easeOut' }}
        >
          <motion.div
            className="h-full w-full"
            initial="ssr"
            animate={show ? { scale: [1.05, 1] } : undefined}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.15, ease: 'easeOut' }}
          >
            <div className="relative h-full w-full transition-transform duration-300 ease-out lg:group-hover:scale-[1.02]">
              <Image
                src="/profile.webp"
                alt="Anas Furqan"
                fill
                priority
                sizes="(min-width: 1024px) 480px, 360px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </motion.div>
        {show && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.9, ease: 'easeOut' }}
          >
            <BorderBeam radius={12} />
          </motion.div>
        )}
        <figcaption className="absolute -bottom-3 -left-3 z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-line bg-surface px-3 py-1 text-sm lg:-left-4">
          <span className="pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]" aria-hidden />
          <span>
            <span className="text-muted">Now:</span> BSCS @ FAST‑NUCES ’29
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Hero() {
  const role = useTypewriter(personalInfo.roles);
  const seq = (i: number) => 0.45 + i * 0.1;

  return (
    <section id="hero" className="noise relative overflow-clip" style={{ '--noise-o': 0.035 } as CSSProperties}>
      <div className="wrap relative">
        <div className="grid items-center gap-12 pb-12 pt-[calc(var(--nav-h)+clamp(24px,5vh,56px))] lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:pb-[clamp(24px,4vh,48px)]">
          <div>
            <BlurFade inView={false} offset={6}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1 text-sm">
                <span className="pulse h-2 w-2 rounded-full bg-[var(--success)]" aria-hidden />
                <span className="shiny">Available for opportunities</span>
              </span>
            </BlurFade>

            <h1 className="serif h-display mt-6 font-semibold tracking-[-0.035em]" aria-label="Anas Furqan">
              <SplitText text="Anas" delay={0.1} />
              <br />
              <SplitText text="Furqan" delay={0.2} />
              <Sparkles>
                <SplitText text="." delay={0.35} className="text-accent" />
              </Sparkles>
            </h1>

            <BlurFade inView={false} delay={seq(0)}>
              <p className="mt-6 flex h-8 items-center font-mono text-base md:text-lg">
                <span className="sr-only">{personalInfo.title}</span>
                <span aria-hidden className="mr-2 text-muted">&gt;</span>
                <span aria-hidden>
                  {role}
                  <span className="cursor-blink" />
                </span>
              </p>
            </BlurFade>

            <BlurFade inView={false} delay={seq(1)}>
              <p className="measure mt-4 text-lg text-muted">{nobreak(personalInfo.bio)}</p>
            </BlurFade>
            <BlurFade inView={false} delay={seq(2)}>
              <p className="measure mt-4 font-medium">
                {nobreak('Hackathon winner (AI FEST, NED) · 100% merit scholar at FAST-NUCES')}
              </p>
            </BlurFade>

            <BlurFade inView={false} delay={seq(3)} className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic intensity={0.3}>
                <Link href="/#projects" className="btn-primary">
                  View work <ArrowDown size={16} aria-hidden className="nudge-y" />
                </Link>
              </Magnetic>
              <Link href="/#contact" className="btn-outline btn-fill">
                Get in touch <ArrowRight size={16} aria-hidden className="nudge-x" />
              </Link>
            </BlurFade>

            <BlurFade inView={false} delay={seq(4)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={14} aria-hidden /> {personalInfo.location}
              </span>
              <div className="flex items-center gap-2">
                {socials.map(({ href, Icon, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="icon-btn transition-transform duration-200 ease-out hover:scale-110 hover:text-accent"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </BlurFade>
          </div>

          <HeroPhoto />
        </div>

        <Stats />
      </div>
    </section>
  );
}

function Stats() {
  return (
    <div className="relative">
      <DrawLine className="absolute inset-x-0 top-0" />
      <dl className="grid grid-cols-2 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.l} className={`flex flex-col-reverse justify-end border-line py-6 pr-6 ${statCell[i]}`}>
            <BlurFade as="dt" delay={0.5 + i * 0.08} offset={6} className="mt-2 text-sm text-muted">
              {s.l}
            </BlurFade>
            <dd className="serif text-3xl font-medium leading-none md:text-5xl">
              {s.count === false ? (
                <BlurFade as="span" delay={0.1 + i * 0.08} offset={6} blur="0px">
                  {s.v}
                  {s.s}
                </BlurFade>
              ) : (
                <NumberTicker value={s.v} suffix={s.s} delay={0.1 + i * 0.08} />
              )}
            </dd>
          </div>
        ))}
      </dl>
      <DrawLine className="absolute inset-x-0 bottom-0" delay={0.15} />
    </div>
  );
}
