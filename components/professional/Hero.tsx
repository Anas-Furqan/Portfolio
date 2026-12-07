'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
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

/* Flat labels pinned to the photo's edges. Desktop only; they sit inside the 400px column so they can't overflow. */
const badges: { title: string; sub: string; pos: CSSProperties }[] = [
  { title: 'Merit Scholar', sub: 'FAST-NUCES', pos: { top: 48, left: 0 } },
  { title: 'Hackathon Winner', sub: 'AI FEST · NED', pos: { top: 176, right: 0 } },
  { title: '2nd Position', sub: 'BIEK Karachi', pos: { bottom: 128, left: 0 } },
  { title: 'Hackathon Lead', sub: 'DevDay · ACM NUCES', pos: { bottom: 32, right: 0 } },
];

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

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/* Left padding per stat cell: hairline-separated, first cell of each row flush with the page edge */
const statPad = ['pl-0', 'pl-6', 'pl-0 sm:pl-6', 'pl-6'];

export default function Hero() {
  const role = useTypewriter(personalInfo.roles);

  return (
    <section id="hero" className="pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="wrap">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_400px]">
          <div>
            <Image
              src="/profile.webp"
              alt=""
              width={64}
              height={64}
              priority
              className="fade-up mb-8 h-16 w-16 rounded-full border border-line object-cover object-top lg:hidden"
              style={d(0)}
            />

            <p className="fade-up flex items-center gap-2 text-sm text-muted" style={d(60)}>
              <span className="h-2 w-2 rounded-full bg-fg" aria-hidden />
              Available for opportunities
            </p>

            <h1 className="fade-up serif mt-6 text-[56px] leading-none md:text-4xl" style={d(120)}>
              Anas
              <br />
              Furqan<span className="text-accent">.</span>
            </h1>

            <p className="fade-up mt-6 flex h-8 items-center font-mono text-base md:text-lg" style={d(180)}>
              <span className="sr-only">{personalInfo.title}</span>
              <span aria-hidden className="mr-2 text-muted">&gt;</span>
              <span aria-hidden>
                {role}
                <span className="cursor-blink" />
              </span>
            </p>

            <p className="fade-up measure mt-6 text-lg text-muted" style={d(240)}>
              {personalInfo.bio}
            </p>

            <div className="fade-up mt-8 flex flex-wrap gap-4" style={d(300)}>
              <Link href="/#projects" className="btn-primary">
                View work <ArrowDown size={16} aria-hidden />
              </Link>
              <Link href="/#contact" className="btn-outline">
                Get in touch
              </Link>
            </div>

            <div className="fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2" style={d(360)}>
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

          <div className="fade-up relative hidden h-[464px] w-[400px] lg:block" style={d(280)} aria-hidden>
            <div className="absolute inset-y-0 left-12 right-12 overflow-hidden rounded-lg border border-line bg-surface">
              <Image src="/profile.webp" alt="" fill priority sizes="304px" className="object-cover object-top" />
            </div>

            {badges.map((b) => (
              <div key={b.title} className="absolute rounded border border-line bg-surface px-4 py-2" style={b.pos}>
                <p className="text-sm font-medium leading-tight">{b.title}</p>
                <p className="text-sm leading-tight text-muted">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4 md:mt-24">
          {stats.map((s, i) => (
            <div key={s.l} className={`fade-up bg-bg py-6 pr-6 ${statPad[i]}`} style={d(450 + i * 60)}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="serif text-2xl leading-none md:text-3xl">{s.n}</dd>
              <dd className="mt-2 text-sm text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
