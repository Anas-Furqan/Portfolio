'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Menu, X, Sun, Moon, Download, LayoutGrid } from 'lucide-react';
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

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.split('#')[1];
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className="group relative rounded-lg px-3 py-2 text-sm transition-colors hover:text-[var(--ink-1)]"
                style={{ color: isActive ? 'var(--accent)' : 'var(--ink-2)', fontWeight: isActive ? 600 : 400 }}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  style={{ background: 'var(--accent-solid)' }}
                />
              </Link>
            );
          })}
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
          <a href={RESUME_URL} download className="btn-primary btn-sm ml-1 hidden lg:inline-flex">
            <Download size={14} /> Resume
          </a>
          <Link
            href="/terminal"
            className="btn-ghost btn-sm ml-1 font-mono"
            title="Switch to terminal mode"
            aria-label="Switch to terminal mode"
          >
            <LayoutGrid size={13} aria-hidden /> Switch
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
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden"
          style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--line)' }}
        >
          <div className="wrap flex flex-col py-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base transition-colors hover:bg-[var(--surface-hover)]"
                style={{ color: active === l.href.split('#')[1] ? 'var(--accent)' : 'var(--ink-1)' }}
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
