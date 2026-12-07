'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Menu, X, Sun, Moon, Download, Terminal as TerminalIcon } from 'lucide-react';
import { personalInfo } from '@/data/content';
import { navLinks, RESUME_URL } from '@/data/site';

type Theme = 'dark' | 'light';

function applyTheme(t: Theme) {
  if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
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
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  // Magic UI "Animated Theme Toggler": circular reveal from the button (View Transitions), instant fallback
  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const commit = () => {
      setTheme(next);
      applyTheme(next);
      try { localStorage.setItem('theme-v2', next); } catch {}
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return commit();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(() => flushSync(commit)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
      );
    });
  };

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const ease = { duration: 0.35, ease: 'easeOut' } as const;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {/* Aceternity "Resizable Navbar": full width at the top, a compact centred bar once scrolled */}
      <motion.div
        layout
        transition={ease}
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 ${
          scrolled || open
            ? 'mt-3 h-14 w-[calc(100%-24px)] max-w-[1040px] rounded-full border border-line bg-surface px-4 shadow-[var(--shadow-bar)] lg:px-6'
            : 'wrap h-16 border border-transparent bg-transparent'
        }`}
      >
        <motion.div layout="position" transition={ease}>
          <Link href="/" className="serif text-xl leading-none" aria-label="Anas Furqan — home">
            Anas Furqan
          </Link>
        </motion.div>

        <motion.nav layout="position" transition={ease} aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.split('#')[1];
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className={`u-link relative py-1 text-sm ${isActive ? 'text-accent' : 'text-fg'}`}
              >
                {l.label}
                {isActive && (
                  <motion.span layoutId="nav-underline" transition={ease} className="absolute inset-x-0 -bottom-px h-px bg-accent" />
                )}
              </Link>
            );
          })}
        </motion.nav>

        <motion.div layout="position" transition={ease} className="flex items-center gap-2">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="icon-btn hidden lg:inline-flex" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={themeLabel} title={themeLabel}>
            <ThemeIcon size={16} />
          </button>
          <a href={RESUME_URL} download className="btn-primary btn-sm btn-shine hidden lg:inline-flex">
            <Download size={14} aria-hidden /> Resume
          </a>
          <Link href="/terminal" className="btn-outline btn-sm" title="Switch to terminal mode" aria-label="Switch to terminal mode">
            <TerminalIcon size={14} aria-hidden className="nudge-x" /> Switch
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
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="pointer-events-auto mx-auto mt-2 w-[calc(100%-24px)] max-w-[1040px] rounded-3xl border border-line bg-surface px-6 py-4 shadow-[var(--shadow-bar)] lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {navLinks.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.25, ease: 'easeOut' }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-line py-4 serif text-2xl ${active === l.href.split('#')[1] ? 'text-accent' : 'text-fg'}`}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="flex items-center gap-2 pt-4">
              <a href={RESUME_URL} download className="btn-primary btn-sm btn-shine">
                <Download size={14} aria-hidden /> Resume
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
