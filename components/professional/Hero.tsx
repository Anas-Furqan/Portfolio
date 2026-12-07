'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/content';

/* Terminal-style typing line under the name */
function useTypewriter(words: string[], speed = 75, pause = 1800) {
  const [text, setText] = useState('');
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

const stats = [
  { n: '5+', l: 'Hackathons' },
  { n: '10+', l: 'Projects shipped' },
  { n: '100%', l: 'Merit scholarship' },
  { n: '2nd', l: 'Position, BIEK Karachi' },
];

const socials = [
  { href: personalInfo.github, Icon: Github, label: 'GitHub', external: true },
  { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Email', external: false },
];

/* Keep names like FAST-NUCES on one line (U+2011 non-breaking hyphen) */
const nobreak = (t: string) => t.replace(/FAST-NUCES/g, 'FAST‑NUCES');

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/* Left padding per stat cell: hairline-separated, first cell of each row flush with the page edge */
const statPad = ['pl-0', 'pl-6', 'pl-0 sm:pl-6', 'pl-6'];

export default function Hero() {
  const role = useTypewriter(personalInfo.roles);

  return (
    <section id="hero" className="pt-32 md:pt-40">
      <div className="wrap">
        <p className="fade-up flex items-center gap-2 text-sm text-muted" style={d(0)}>
          <span className="h-2 w-2 rounded-full bg-fg" aria-hidden />
          Available for opportunities
        </p>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_44%] lg:gap-16">
          <div>
            <h1
              className="fade-up serif text-4xl font-semibold leading-[0.95] tracking-[-0.035em] md:text-6xl"
              style={d(80)}
            >
              Anas
              <br />
              Furqan<span className="text-accent">.</span>
            </h1>

            <p className="fade-up mt-8 flex h-8 items-center font-mono text-base md:text-lg" style={d(160)}>
              <span className="sr-only">{personalInfo.title}</span>
              <span aria-hidden className="mr-2 text-muted">&gt;</span>
              <span aria-hidden>
                {role}
                <span className="cursor-blink" />
              </span>
            </p>

            <p className="fade-up measure mt-6 text-lg text-muted" style={d(220)}>
              {nobreak(personalInfo.bio)}
            </p>
            <p className="fade-up measure mt-4 font-medium" style={d(260)}>
              {nobreak('Hackathon winner (AI FEST, NED) · 100% merit scholar at FAST-NUCES')}
            </p>

            <div className="fade-up mt-8 flex flex-wrap gap-4" style={d(300)}>
              <Link href="/#projects" className="btn-primary">
                View work <ArrowDown size={16} aria-hidden className="nudge-y" />
              </Link>
              <Link href="/#contact" className="btn-outline">
                Get in touch <ArrowRight size={16} aria-hidden className="nudge-x" />
              </Link>
            </div>

            <div className="fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2" style={d(340)}>
              <span className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={14} aria-hidden /> {personalInfo.location}
              </span>
              <div className="flex items-center gap-2">
                {socials.map(({ href, Icon, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="icon-btn"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <figure className="fade-up w-full max-w-[360px] lg:max-w-none" style={d(200)}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
              <Image
                src="/profile.webp"
                alt="Anas Furqan"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 360px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 text-sm text-muted">Karachi, 2026</figcaption>
          </figure>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4 md:mt-24">
          {stats.map((s, i) => (
            <div key={s.l} className={`fade-up flex flex-col-reverse justify-end bg-bg py-6 pr-6 ${statPad[i]}`} style={d(450 + i * 60)}>
              <dt className="mt-2 text-sm text-muted">{s.l}</dt>
              <dd className="serif text-3xl font-medium leading-none md:text-5xl">{s.n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
