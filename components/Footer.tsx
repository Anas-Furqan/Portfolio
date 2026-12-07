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
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="serif text-xl">
            {personalInfo.name}
          </Link>
          <p className="mt-1 text-sm text-muted">
            {personalInfo.title} · {personalInfo.location}
          </p>
          <p className="mt-4 text-sm text-muted">
            © {year ?? ''} {personalInfo.name}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="u-link justify-self-start">
              {l.label}
            </Link>
          ))}
          {external.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="u-link justify-self-start">
              {l.label}
            </a>
          ))}
          <a href={`mailto:${personalInfo.email}`} className="u-link justify-self-start">
            Email
          </a>
          <a href={RESUME_URL} download className="u-link justify-self-start">
            Resume
          </a>
          <Link href="/terminal" className="u-link justify-self-start">
            Terminal mode
          </Link>
        </nav>
      </div>
    </footer>
  );
}
