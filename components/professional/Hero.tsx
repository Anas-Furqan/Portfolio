'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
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

/* Badges stay inside the photo column (no negative offsets) so they can't overflow. Desktop only. */
const badges: { title: string; sub: string; pos: CSSProperties; dur: string; d: string }[] = [
  { title: 'Merit Scholar', sub: 'FAST-NUCES', pos: { top: '5%', left: 0 }, dur: '4.6s', d: '0ms' },
  { title: 'Hackathon Winner', sub: 'AI FEST · NED', pos: { top: '30%', right: 0 }, dur: '5.2s', d: '700ms' },
  { title: '2nd Position', sub: 'BIEK Karachi', pos: { bottom: '20%', left: 0 }, dur: '4.9s', d: '1200ms' },
  { title: 'Hackathon Lead', sub: 'DevDay · ACM NUCES', pos: { bottom: '3%', right: 0 }, dur: '4.3s', d: '400ms' },
];

const stats = [
  { n: '5+', l: 'Hackathons' },
  { n: '10+', l: 'Projects shipped' },
  { n: '100%', l: 'Merit scholarship' },
  { n: '2nd', l: 'Position · BIEK Karachi' },
];

const socials = [
  { href: personalInfo.github, Icon: Github, label: 'GitHub', external: true },
  { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Email', external: false },
];

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Hero() {
  const role = useTypewriter(personalInfo.roles);

  return (
    <section id="hero" className="dot-grid relative overflow-clip pt-28 pb-14 md:pt-36 md:pb-20">
      {/* Soft accent glow (background only, no gradient text) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full"
        style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)' }}
      />

      <div className="wrap relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_420px] xl:gap-16">
          <div>
            <Image
              src="/profile.webp"
              alt=""
              width={76}
              height={76}
              priority
              className="fade-up mb-6 h-[76px] w-[76px] rounded-full object-cover object-top lg:hidden"
              style={{ border: '2px solid var(--accent-solid)', ...d(0) }}
            />

            <span className="tag fade-up mb-6" style={d(60)}>
              <span className="pulse-dot h-1.5 w-1.5 rounded-full" style={{ background: 'var(--success)' }} aria-hidden />
              Available for opportunities
            </span>

            <h1
              className="fade-up font-bold"
              style={{ fontSize: 'clamp(42px, 6.2vw, 68px)', lineHeight: 1.02, letterSpacing: '-0.04em', ...d(120) }}
            >
              Anas
              <br />
              Furqan
            </h1>

            <p className="fade-up mt-5 flex h-8 items-center gap-2.5 font-mono text-base md:text-lg" style={d(180)}>
              <Terminal size={17} style={{ color: 'var(--accent-solid)' }} aria-hidden className="shrink-0" />
              <span className="sr-only">{personalInfo.title}</span>
              <span aria-hidden style={{ color: 'var(--accent)' }}>
                {role}
                <span className="cursor-blink" />
              </span>
            </p>

            <p className="subheading fade-up mt-4 max-w-md" style={d(240)}>
              {personalInfo.bio}
            </p>

            <div className="fade-up mt-8 flex flex-wrap gap-3" style={d(300)}>
              <Link href="/#projects" className="btn-primary">
                View work <ArrowDown size={16} aria-hidden />
              </Link>
              <Link href="/#contact" className="btn-ghost">
                <Mail size={16} aria-hidden /> Get in touch
              </Link>
            </div>

            <div className="fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2" style={d(360)}>
              <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--ink-3)' }}>
                <MapPin size={14} aria-hidden /> {personalInfo.location}
              </span>
              <div className="flex items-center gap-1">
                {socials.map(({ href, Icon, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="icon-btn hover:-translate-y-0.5"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="fade-up relative mx-auto hidden w-[420px] py-6 lg:block" style={d(280)} aria-hidden>
            {/* Offset frame behind the photo */}
            <div
              className="absolute left-1/2 top-6 h-[390px] w-[310px] translate-x-[calc(-50%+16px)] translate-y-4 rounded-2xl"
              style={{ border: '1px solid var(--accent-border)' }}
            />
            <div
              className="relative mx-auto h-[390px] w-[310px] overflow-hidden rounded-2xl"
              style={{ border: '2px solid var(--accent-solid)', background: 'var(--bg-card)', boxShadow: 'var(--shadow)' }}
            >
              <Image src="/profile.webp" alt="" fill priority sizes="310px" className="object-cover object-top" />
            </div>

            {badges.map((b) => (
              <div key={b.title} className="absolute" style={b.pos}>
                <div
                  className="card float px-3.5 py-2.5"
                  style={{ boxShadow: 'var(--shadow)', borderRadius: 12, '--dur': b.dur, '--d': b.d } as CSSProperties}
                >
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold leading-tight">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent-solid)' }} />
                    {b.title}
                  </p>
                  <p className="mt-0.5 pl-3 font-mono text-[11px] leading-tight" style={{ color: 'var(--ink-3)' }}>
                    {b.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-14 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4 md:mt-20"
          style={{ borderColor: 'var(--line)' }}
        >
          {stats.map((s, i) => (
            <div key={s.l} className="fade-up" style={d(450 + i * 70)}>
              <p className="text-2xl font-bold tracking-tight md:text-3xl">{s.n}</p>
              <p className="mt-1 font-mono text-xs" style={{ color: 'var(--ink-3)' }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
