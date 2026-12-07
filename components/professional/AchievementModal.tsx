'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Download, ExternalLink, ArrowLeft } from 'lucide-react';
import { type Achievement, achievementTypeLabel } from '@/data/achievements';

type View = 'cert' | 'shield' | 'shields';
type Shield = { url: string; label: string };

/** Image that always fits the space it is given (object-fit: contain). */
function Fit({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full w-full">
      <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, 672px" className="object-contain" />
    </div>
  );
}

function ShieldGallery({ shields, selected, onSelect }: { shields: Shield[]; selected: Shield | null; onSelect: (s: Shield | null) => void }) {
  if (selected) {
    return (
      <div className="flex h-full flex-col gap-2">
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="u-link inline-flex shrink-0 items-center gap-2 self-start text-sm"
        >
          <ArrowLeft size={14} aria-hidden /> All awards
        </button>
        <div className="min-h-0 flex-1">
          <Fit src={selected.url} alt={selected.label} />
        </div>
      </div>
    );
  }

  return (
    <ul className="grid h-full grid-cols-2 content-start gap-2 overflow-y-auto sm:grid-cols-3">
      {shields.map((s) => (
        <li key={s.url}>
          <button
            type="button"
            onClick={() => onSelect(s)}
            className="card card-hover flex w-full flex-col items-center gap-2 p-4"
          >
            <span className="relative h-24 w-full">
              <Image src={s.url} alt="" fill sizes="180px" className="object-contain" />
            </span>
            <span className="text-center text-sm text-muted">{s.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

interface Props {
  achievement: Achievement | null;
  onClose: () => void;
  /** layoutId suffix of the element that opened it (Motion Primitives "Morphing Dialog" behaviour) */
  origin?: string | null;
}

export default function AchievementModal({ achievement: a, onClose, origin }: Props) {
  const reduce = useReducedMotion();
  const [view, setView] = useState<View>('cert');
  const [picked, setPicked] = useState<Shield | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!a) return;
    setPicked(null);
    if (a.primaryMedia === 'shield' && a.shieldUrl) setView('shield');
    else setView(a.certUrl ? 'cert' : a.shieldUrl ? 'shield' : 'shields');

    const root = document.documentElement;
    const prevTitle = document.title;
    document.title = `${a.title} — Anas Furqan`;
    const prevFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    root.classList.add('scroll-locked');

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('scroll-locked');
      document.title = prevTitle;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [a, onClose]);

  if (!a) return null;

  const tabs: { key: View; label: string }[] = [];
  const certTab = a.certUrl ? { key: 'cert' as const, label: 'Certificate' } : null;
  const shieldTab = a.shieldUrl ? { key: 'shield' as const, label: 'Award' } : null;
  if (a.primaryMedia === 'shield') [shieldTab, certTab].forEach((t) => t && tabs.push(t));
  else [certTab, shieldTab].forEach((t) => t && tabs.push(t));
  if (a.groupedShields?.length) tabs.push({ key: 'shields', label: 'All awards' });

  const current =
    view === 'cert' ? a.certUrl : view === 'shield' ? a.shieldUrl : picked?.url;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0"
        style={{ background: 'var(--overlay)' }}
        onClick={onClose}
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-title"
        ref={panelRef}
        tabIndex={-1}
        layoutId={origin ? `morph-${origin}` : undefined}
        initial={origin ? undefined : { opacity: 0, y: 12 }}
        animate={origin ? undefined : { opacity: 1, y: 0 }}
        exit={origin ? undefined : { opacity: 0, y: 12 }}
        transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
        className="modal-panel relative flex h-[94dvh] w-full flex-col overflow-hidden outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl"
        style={{ borderRadius: 16 }}
      >
       <motion.div
        className="flex min-h-0 flex-1 flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: reduce ? 0 : 0.15, duration: reduce ? 0 : 0.25 } }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.1 } }}
       >
        {/* Header — always visible */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div className="min-w-0">
            <p className="text-sm text-muted">
              {a.date} · {achievementTypeLabel[a.type]}
            </p>
            <h2 id="cert-title" className="serif mt-1 text-2xl leading-tight">{a.title}</h2>
            <p className="mt-1 text-sm text-muted">{a.issuer}</p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {tabs.length > 1 && (
          <div className="shrink-0 px-6 pt-4">
            <div role="tablist" className="flex gap-1 rounded-full bg-surface p-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={view === t.key}
                  onClick={() => { setView(t.key); setPicked(null); }}
                  className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors duration-200 ${
                    view === t.key ? 'bg-bg text-fg shadow-[0_0_0_1px_var(--border)]' : 'text-muted hover:text-fg'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Media — takes the remaining height and shrinks to fit */}
        <div className="min-h-0 flex-1 p-6 sm:h-[min(58vh,540px)] sm:flex-[0_1_auto]">
          {view === 'cert' && a.certUrl && <Fit src={a.certUrl} alt={`${a.title} certificate`} />}
          {view === 'shield' && a.shieldUrl && <Fit src={a.shieldUrl} alt={`${a.title} award`} />}
          {view === 'shields' && a.groupedShields && (
            <ShieldGallery shields={a.groupedShields} selected={picked} onSelect={setPicked} />
          )}
        </div>

        {/* Footer — always visible */}
        <div className="shrink-0 space-y-4 border-t border-line px-6 py-4">
          <p className="max-h-24 overflow-y-auto text-sm text-muted">
            {a.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {current && (
              <a href={current} download className="btn-primary btn-sm">
                <Download size={14} aria-hidden /> Download
              </a>
            )}
            {a.pdfUrl && (
              <a href={a.pdfUrl} target="_blank" rel="noreferrer" className="btn-outline btn-sm">
                <ExternalLink size={14} aria-hidden /> Original PDF
              </a>
            )}
            {a.projectSlug ? (
              <Link href={`/projects/${a.projectSlug}`} className="btn-outline btn-sm">
                Project: {a.projectName}
              </Link>
            ) : (
              a.projectDemo && (
                <a href={a.projectDemo} target="_blank" rel="noreferrer" className="btn-outline btn-sm">
                  <ExternalLink size={14} aria-hidden /> {a.projectName}
                </a>
              )
            )}
          </div>
        </div>
       </motion.div>
      </motion.div>
    </div>
  );
}
