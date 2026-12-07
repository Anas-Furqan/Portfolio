'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { LayoutGrid, ChevronRight, Terminal } from 'lucide-react';
import {
  HelpOutput, AboutOutput, SkillsOutput, ProjectsOutput,
  AchievementsOutput, EducationOutput, ContactOutput, NotFoundOutput,
  COMMAND_LIST,
} from './commands';
import CertificateModal from '@/components/professional/CertificateModal';
import { useUrlModal } from '@/lib/useUrlModal';
import { useRouter } from 'next/navigation';

interface Line {
  id: string;
  type: 'input' | 'output' | 'boot';
  content: React.ReactNode;
}


const BOOT_LINES = [
  { d: 0,    t: 'Initializing portfolio v2.1.0...' },
  { d: 250,  t: 'Loading: [skills] [projects] [achievements] [education]' },
  { d: 600,  t: '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%' },
  { d: 850,  t: '' },
  { d: 950,  t: '╔══════════════════════════════════════╗' },
  { d: 1000, t: '║      ANAS FURQAN · PORTFOLIO          ║' },
  { d: 1050, t: '║  Full Stack · Real-Time · AI · Web3   ║' },
  { d: 1100, t: '╚══════════════════════════════════════╝' },
  { d: 1250, t: '' },
  { d: 1350, t: "Type 'help' to see available commands." },
  { d: 1550, t: '' },
];

const GUIDE = [
  { title: 'Navigation', commands: [
    { cmd: 'about',   desc: 'Who I am' },
    { cmd: 'help',    desc: 'All commands' },
    { cmd: 'clear',   desc: 'Clear screen' },
  ]},
  { title: 'Portfolio', commands: [
    { cmd: 'skills',       desc: 'Tech stack' },
    { cmd: 'projects',     desc: 'All projects' },
    { cmd: 'achievements', desc: 'Awards & certs' },
    { cmd: 'education',    desc: 'Background' },
    { cmd: 'contact',      desc: 'Get in touch' },
  ]},
];

function uid() { return Math.random().toString(36).slice(2); }

export default function TerminalView() {
  const [lines, setLines]       = useState<Line[]>([]);
  const [input, setInput]       = useState('');
  const [history, setHistory]   = useState<string[]>([]);
  const [histIdx, setHistIdx]   = useState(-1);
  const [booted, setBooted]     = useState(false);
  const [suggestion, setSuggest]= useState('');
  const { open: openCert } = useUrlModal('cert');
  const router = useRouter();

  const bodyRef  = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addLine = useCallback((line: Omit<Line, 'id'>) => {
    setLines(prev => [...prev, { ...line, id: uid() }]);
  }, []);

  // Boot sequence
  useEffect(() => {
    let cancelled = false;
    let seen = false;
    try { seen = !!sessionStorage.getItem('af-term-booted'); sessionStorage.setItem('af-term-booted', '1'); } catch {}
    if (seen) {
      addLine({ type: 'boot', content: "Type 'help' to see available commands." });
      setBooted(true);
      return;
    }
    BOOT_LINES.forEach(({ d, t }) => {
      setTimeout(() => {
        if (!cancelled) addLine({ type: 'boot', content: t });
      }, d);
    });
    setTimeout(() => { if (!cancelled) setBooted(true); }, 1650);
    return () => { cancelled = true; };
  }, [addLine]);

  // Auto scroll
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  // Autocomplete suggestion
  useEffect(() => {
    if (!input.trim()) { setSuggest(''); return; }
    const match = COMMAND_LIST.find(c => c.startsWith(input.toLowerCase()) && c !== input.toLowerCase());
    setSuggest(match ? match.slice(input.length) : '');
  }, [input]);

  const handleOpenProject = useCallback((id: string) => router.push(`/projects/${id}`), [router]);

  const handleOpenAchievement = openCert;

  const execute = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    addLine({ type: 'input', content: raw.trim() });
    setHistory(h => [raw.trim(), ...h.slice(0, 49)]);
    setHistIdx(-1);

    if (cmd === 'clear') { setLines([]); return; }
    if (cmd === 'switch' || cmd === 'exit') { router.push('/'); return; }

    let output: React.ReactNode;
    switch (cmd) {
      case 'help':         output = <HelpOutput />; break;
      case 'about':        output = <AboutOutput />; break;
      case 'skills':       output = <SkillsOutput />; break;
      case 'projects':
        output = <ProjectsOutput onSelect={handleOpenProject} />;
        break;
      case 'achievements':
        output = <AchievementsOutput onView={handleOpenAchievement} />;
        break;
      case 'education':    output = <EducationOutput />; break;
      case 'contact':      output = <ContactOutput />; break;
      default:             output = <NotFoundOutput cmd={cmd} />; break;
    }
    addLine({ type: 'output', content: output });
  }, [addLine, router, handleOpenProject, handleOpenAchievement]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      execute(input);
      setInput('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestion) setInput(prev => prev + suggestion);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(idx);
      setInput(history[idx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(histIdx - 1, -1);
      setHistIdx(idx);
      setInput(idx === -1 ? '' : (history[idx] ?? ''));
    }
  };

  return (
    <div className="force-dark fixed inset-0 flex flex-col" style={{ background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-mono), monospace' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 flex-shrink-0"
        style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="flex items-center gap-2">
          <Terminal size={14} style={{ color: 'var(--accent)' }} />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>anas@portfolio</span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>— terminal v2.1</span>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors hover:border-[var(--accent)]"
          style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', color: 'var(--accent)' }}
        >
          <LayoutGrid size={11} />
          Switch
        </Link>
      </div>

      {/* Content */}
      <div className="flex flex-1 min-h-0">
        {/* ── Terminal ── */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Chrome */}
          <div className="flex items-center gap-2 px-5 py-3 flex-shrink-0"
            style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div className="flex gap-1.5">
              {[['var(--border-strong)','var(--border-strong)','var(--border-strong)']].flat().map(c => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>anas@portfolio: ~</span>
          </div>

          {/* Output */}
          <div
            ref={bodyRef}
            className="flex-1 overflow-y-auto px-5 py-4"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'var(--border-strong) transparent' }}
            onClick={() => inputRef.current?.focus()}
          >
            <AnimatePresence initial={false}>
              {lines.map(line => (
                <motion.div
                  key={line.id}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.13 }}
                >
                  {line.type === 'boot' && (
                    <div className="font-mono text-sm py-px"
                      style={{ color: typeof line.content === 'string' && (line.content as string).startsWith('▓') ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {line.content}
                    </div>
                  )}
                  {line.type === 'input' && (
                    <div className="flex items-center gap-2 py-1 mt-2">
                      <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>anas@portfolio</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>~</span>
                      <ChevronRight size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span className="font-mono text-sm" style={{ color: 'var(--text)' }}>{line.content}</span>
                    </div>
                  )}
                  {line.type === 'output' && (
                    <div className="pb-2 pl-1">{line.content}</div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Input prompt */}
            {booted && (
              <div className="flex items-center gap-2 py-1 mt-2">
                <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>anas@portfolio</span>
                <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--accent)' }}>~</span>
                <ChevronRight size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div className="relative flex-1 flex items-center">
                  {/* Ghost suggestion */}
                  {suggestion && (
                    <span className="absolute left-0 pointer-events-none font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
                      {input}{suggestion}
                    </span>
                  )}
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                    className="bg-transparent outline-none font-mono text-sm w-full relative z-10"
                    style={{ color: 'var(--text)', caretColor: 'var(--accent)' }}
                    aria-label="Terminal input"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Guide panel ── */}
        <div className="hidden lg:flex flex-col w-72 flex-shrink-0 overflow-y-auto"
          style={{ borderLeft: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div className="px-5 py-4 flex-shrink-0"
            style={{ borderBottom: '1px solid var(--border)' }}>
            <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--accent)' }}>Command Guide</p>
          </div>

          <div className="px-5 py-4 space-y-6 flex-1">
            {GUIDE.map(section => (
              <div key={section.title}>
                <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>{section.title}</p>
                <div className="space-y-1">
                  {section.commands.map(({ cmd, desc }) => (
                    <button
                      key={cmd}
                      onClick={() => { execute(cmd); inputRef.current?.focus(); }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left group transition-all duration-150"
                      style={{ background: 'var(--surface)', border: '1px solid transparent' }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
                      }}
                    >
                      <span className="text-xs" style={{ color: 'var(--accent)' }}>{cmd}</span>
                      <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Shortcuts */}
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Shortcuts</p>
              <div className="space-y-1.5">
                {[['↑ / ↓','History'],['Tab','Autocomplete'],['Enter','Execute']].map(([k, d]) => (
                  <div key={k} className="flex items-center justify-between px-3 py-1.5">
                    <span className="text-xs px-1.5 py-px rounded"
                      style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                      {k}
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                            <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Click commands above to run →</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals — render on top of terminal */}
      <CertificateModal />
    </div>
  );
}
