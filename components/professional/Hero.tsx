import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/content';

/* Badges sit inside the photo column (no negative offsets),
   so they can never push past the viewport. Desktop only. */
const badges = [
  { title: 'Merit Scholar', sub: 'FAST-NUCES', pos: { top: '6%', left: 0 } },
  { title: 'Hackathon Winner', sub: 'AI FEST · NED', pos: { top: '34%', right: 0 } },
  { title: 'Board Topper', sub: 'BIEK Karachi', pos: { bottom: '18%', left: 0 } },
  { title: 'Hackathon Lead', sub: 'DevDay · ACM NUCES', pos: { bottom: '4%', right: 0 } },
];

const stats = [
  { n: '5+', l: 'Hackathons' },
  { n: '10+', l: 'Projects shipped' },
  { n: '100%', l: 'Merit scholarship' },
  { n: '2nd', l: 'BIEK Karachi' },
];

const socials = [
  { href: personalInfo.github, Icon: Github, label: 'GitHub', external: true },
  { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Email', external: false },
];

export default function Hero() {
  return (
    <section id="hero" className="pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_400px] xl:gap-20">
          <div className="fade-up">
            <Image
              src="/profile.webp"
              alt=""
              width={72}
              height={72}
              priority
              className="mb-6 h-[72px] w-[72px] rounded-full object-cover object-top lg:hidden"
              style={{ border: '1px solid var(--line-strong)' }}
            />

            <span className="tag mb-6">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--success)' }} aria-hidden />
              Available for opportunities
            </span>

            <h1
              className="font-bold tracking-tight"
              style={{ fontSize: 'clamp(40px, 6vw, 60px)', lineHeight: 1.05, letterSpacing: '-0.035em' }}
            >
              {personalInfo.name}
            </h1>
            <p className="mt-3 text-lg font-medium md:text-xl" style={{ color: 'var(--ink-2)' }}>
              {personalInfo.title}
            </p>

            <p className="subheading mt-5 max-w-md">{personalInfo.bio}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#projects" className="btn-primary">
                View projects <ArrowRight size={16} />
              </Link>
              <Link href="/#contact" className="btn-ghost">
                Contact me
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--ink-3)' }}>
                <MapPin size={14} aria-hidden /> {personalInfo.location}
              </span>
              <div className="flex items-center gap-1">
                {socials.map(({ href, Icon, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="icon-btn"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto hidden w-[400px] py-4 lg:block" aria-hidden>
            <div
              className="relative mx-auto h-[380px] w-[300px] overflow-hidden rounded-2xl"
              style={{ border: '1px solid var(--line-strong)', background: 'var(--bg-card)' }}
            >
              <Image
                src="/profile.webp"
                alt=""
                fill
                priority
                sizes="300px"
                className="object-cover object-top"
              />
            </div>
            {badges.map((b) => (
              <div
                key={b.title}
                className="card absolute px-3.5 py-2.5"
                style={{ ...b.pos, boxShadow: 'var(--shadow)', borderRadius: 12 }}
              >
                <p className="text-[13px] font-semibold leading-tight" style={{ color: 'var(--ink-1)' }}>
                  {b.title}
                </p>
                <p className="mt-0.5 font-mono text-[11px] leading-tight" style={{ color: 'var(--ink-3)' }}>
                  {b.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-14 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4 md:mt-20"
          style={{ borderColor: 'var(--line)' }}
        >
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-2xl font-bold tracking-tight">{s.n}</p>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-3)' }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
