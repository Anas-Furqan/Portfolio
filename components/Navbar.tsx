'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Menu, X, Sun, Moon, Download } from 'lucide-react';
import { personalInfo } from '@/data/content';

export const navLinks = [
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Awards', href: '/#awards' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const RESUME_URL = '/Anas_Furqan_Resume.docx';

type Theme = 'dark' | 'light';

function applyTheme(t: Theme) {
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  else document.documentElement.removeAttribute('data-theme');
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change / Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
    try { localStorage.setItem('af-theme', next); } catch {}
  };

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 backdrop-blur-md"
      style={{
        background: 'var(--bg-nav)',
        borderBottom: `1px solid ${scrolled || open ? 'var(--line)' : 'transparent'}`,
        transition: 'border-color 0.2s ease',
      }}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Anas Furqan — home">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[13px] font-bold"
            style={{ background: 'var(--accent-solid)', color: '#fff' }}
          >
            AF
          </span>
          <span className="hidden text-sm font-semibold sm:block" style={{ color: 'var(--ink-1)' }}>
            Anas Furqan
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-[var(--surface-hover)]"
              style={{ color: 'var(--ink-2)' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={themeLabel} title={themeLabel}>
            <ThemeIcon size={17} />
          </button>
          <a href={RESUME_URL} download className="btn-primary btn-sm ml-1 hidden md:inline-flex">
            <Download size={14} /> Resume
          </a>
          <button
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="md:hidden"
          style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--line)' }}
        >
          <div className="wrap flex flex-col py-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base"
                style={{ color: 'var(--ink-1)' }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
              <a href={RESUME_URL} download className="btn-primary btn-sm">
                <Download size={14} /> Resume
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
