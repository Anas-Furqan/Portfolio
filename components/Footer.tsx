'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { personalInfo } from '@/data/content';
import { navLinks, RESUME_URL } from '@/data/site';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const external = [
    { label: 'GitHub', href: personalInfo.github },
    { label: 'LinkedIn', href: personalInfo.linkedin },
  ];

  return (
    <footer className="border-t" style={{ borderColor: 'var(--line)' }}>
      <div className="wrap flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold">
            {personalInfo.name}
          </Link>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-3)' }}>
            {personalInfo.title} · {personalInfo.location}
          </p>
          <p className="mt-4 text-sm" style={{ color: 'var(--ink-3)' }}>
            © {year ?? ''} {personalInfo.name}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:underline" style={{ color: 'var(--ink-2)' }}>
              {l.label}
            </Link>
          ))}
          {external.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:underline" style={{ color: 'var(--ink-2)' }}>
              {l.label}
            </a>
          ))}
          <a href={`mailto:${personalInfo.email}`} className="hover:underline" style={{ color: 'var(--ink-2)' }}>
            Email
          </a>
          <a href={RESUME_URL} download className="hover:underline" style={{ color: 'var(--ink-2)' }}>
            Resume
          </a>
          <Link href="/terminal" className="hover:underline" style={{ color: 'var(--ink-2)' }}>
            Terminal mode
          </Link>
        </nav>
      </div>
    </footer>
  );
}
