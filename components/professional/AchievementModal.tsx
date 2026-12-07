'use client';

import { useEffect, useRef, useState } from 'react';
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
          className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm u-link"
          style={{ color: 'var(--accent)' }}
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
            className="card card-hover flex w-full flex-col items-center gap-2 p-3"
          >
            <span className="relative h-24 w-full">
              <Image src={s.url} alt="" fill sizes="180px" className="object-contain" />
            </span>
            <span className="text-center text-xs" style={{ color: 'var(--ink-2)' }}>{s.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

interface Props {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementModal({ achievement: a, onClose }: Props) {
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
      <div className="fade-in absolute inset-0" style={{ background: 'var(--overlay)' }} onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-title"
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel fade-up relative flex h-[94dvh] w-full flex-col overflow-hidden rounded-t-2xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl"
        style={{ animationDuration: '0.35s' }}
      >
        {/* Header — always visible */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4" style={{ borderColor: 'var(--line)' }}>
          <div className="min-w-0">
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              {achievementTypeLabel[a.type]} · {a.date}
            </p>
            <h2 id="cert-title" className="mt-1 text-lg font-semibold leading-snug">{a.title}</h2>
            <p className="mt-0.5 text-sm" style={{ color: 'var(--ink-2)' }}>{a.issuer}</p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {tabs.length > 1 && (
          <div className="shrink-0 px-5 pt-4">
            <div role="tablist" className="flex gap-1 rounded-lg p-1" style={{ background: 'var(--surface)' }}>
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={view === t.key}
                  onClick={() => { setView(t.key); setPicked(null); }}
                  className="flex-1 rounded-md py-1.5 text-sm font-medium transition-colors"
                  style={
                    view === t.key
                      ? { background: 'var(--accent-solid)', color: '#fff' }
                      : { color: 'var(--ink-2)' }
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Media — takes the remaining height and shrinks to fit */}
        <div className="min-h-0 flex-1 p-5 sm:h-[min(58vh,540px)] sm:flex-[0_1_auto]">
          {view === 'cert' && a.certUrl && <Fit src={a.certUrl} alt={`${a.title} certificate`} />}
          {view === 'shield' && a.shieldUrl && <Fit src={a.shieldUrl} alt={`${a.title} award`} />}
          {view === 'shields' && a.groupedShields && (
            <ShieldGallery shields={a.groupedShields} selected={picked} onSelect={setPicked} />
          )}
        </div>

        {/* Footer — always visible */}
        <div className="shrink-0 space-y-3 border-t px-5 py-4" style={{ borderColor: 'var(--line)' }}>
          <p className="max-h-20 overflow-y-auto text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
            {a.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {current && (
              <a href={current} download className="btn-primary btn-sm">
                <Download size={14} aria-hidden /> Download
              </a>
            )}
            {a.pdfUrl && (
              <a href={a.pdfUrl} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                <ExternalLink size={14} aria-hidden /> Original PDF
              </a>
            )}
            {a.projectSlug ? (
              <Link href={`/projects/${a.projectSlug}`} className="btn-ghost btn-sm">
                Project: {a.projectName}
              </Link>
            ) : (
              a.projectDemo && (
                <a href={a.projectDemo} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                  <ExternalLink size={14} aria-hidden /> {a.projectName}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
