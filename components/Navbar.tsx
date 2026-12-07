'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Menu, X, Sun, Moon, Download, Terminal as TerminalIcon } from 'lucide-react';
import { personalInfo } from '@/data/content';
import { navLinks, RESUME_URL } from '@/data/site';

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
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section currently in view (home page only)
  useEffect(() => {
    if (pathname !== '/') { setActive(null); return; }
    const ids = navLinks.map((l) => l.href.split('#')[1]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener('scroll', onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onTop); };
  }, [pathname]);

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
      className="fixed inset-x-0 top-0 z-40 bg-bg"
      style={{
        borderBottom: `1px solid ${scrolled || open ? 'var(--border)' : 'transparent'}`,
        transition: 'border-color 0.2s ease-out',
      }}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="serif text-xl leading-none" aria-label="Anas Furqan — home">
          Anas Furqan
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.split('#')[1];
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className={`u-link text-sm ${isActive ? 'text-accent' : 'text-fg'}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={themeLabel} title={themeLabel}>
            <ThemeIcon size={16} />
          </button>
          <a href={RESUME_URL} download className="btn-primary btn-sm hidden lg:inline-flex">
            <Download size={14} aria-hidden /> Resume
          </a>
          <Link href="/terminal" className="btn-outline btn-sm" title="Switch to terminal mode" aria-label="Switch to terminal mode">
            <TerminalIcon size={14} aria-hidden /> Switch
          </Link>
          <button
            type="button"
            className="icon-btn lg:hidden"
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
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg lg:hidden">
          <div className="wrap flex flex-col py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`border-b border-line py-4 serif text-xl ${active === l.href.split('#')[1] ? 'text-accent' : 'text-fg'}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-4">
              <a href={RESUME_URL} download className="btn-primary btn-sm">
                <Download size={14} aria-hidden /> Resume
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
