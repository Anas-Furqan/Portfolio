'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Download, ExternalLink, ArrowLeft } from 'lucide-react';
import { type Achievement, achievementTypeLabel } from '@/data/achievements';

type View = 'cert' | 'shield' | 'shields';

function MediaImage({ src, alt, download }: { src: string; alt: string; download?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--line)', background: 'var(--bg-elevated)' }}>
      <div className="relative aspect-[4/3] w-full">
        <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, 560px" className="object-contain p-2" />
      </div>
      {download && (
        <figcaption className="flex justify-end border-t px-3 py-2" style={{ borderColor: 'var(--line)' }}>
          <a href={src} download className="btn-ghost btn-sm">
            <Download size={14} aria-hidden /> Download
          </a>
        </figcaption>
      )}
    </figure>
  );
}

function ShieldGallery({ shields }: { shields: { url: string; label: string }[] }) {
  const [selected, setSelected] = useState<{ url: string; label: string } | null>(null);

  if (selected) {
    return (
      <div>
        <button type="button" onClick={() => setSelected(null)} className="mb-3 inline-flex items-center gap-1.5 text-sm hover:underline" style={{ color: 'var(--accent)' }}>
          <ArrowLeft size={14} aria-hidden /> All awards
        </button>
        <MediaImage src={selected.url} alt={selected.label} />
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {shields.map((s) => (
        <li key={s.url}>
          <button
            type="button"
            onClick={() => setSelected(s)}
            className="flex w-full flex-col items-center gap-2 rounded-xl border p-3 transition-colors hover:bg-[var(--surface-hover)]"
            style={{ borderColor: 'var(--line)' }}
          >
            <span className="relative h-20 w-full">
              <Image src={s.url} alt="" fill sizes="160px" className="object-contain" />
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
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!a) return;
    setView(a.certUrl ? 'cert' : a.shieldUrl ? 'shield' : 'shields');

    const prevTitle = document.title;
    document.title = `${a.title} — Anas Furqan`;
    const prevFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.title = prevTitle;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [a, onClose]);

  if (!a) return null;

  const tabs: { key: View; label: string }[] = [];
  if (a.certUrl) tabs.push({ key: 'cert', label: 'Certificate' });
  if (a.shieldUrl) tabs.push({ key: 'shield', label: 'Award' });
  if (a.groupedShields?.length) tabs.push({ key: 'shields', label: 'All awards' });

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0" style={{ background: 'var(--overlay)' }} onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-title"
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel outline-none fade-up relative flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b p-5" style={{ borderColor: 'var(--line)' }}>
          <div className="min-w-0">
            <p className="font-mono text-xs" style={{ color: 'var(--ink-3)' }}>
              {achievementTypeLabel[a.type]} · {a.date}
            </p>
            <h2 id="cert-title" className="mt-1 text-lg font-semibold leading-snug">{a.title}</h2>
            <p className="mt-0.5 text-sm" style={{ color: 'var(--ink-2)' }}>{a.issuer}</p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto p-5">
          {tabs.length > 1 && (
            <div role="tablist" className="flex gap-1 rounded-lg p-1" style={{ background: 'var(--surface)' }}>
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={view === t.key}
                  onClick={() => setView(t.key)}
                  className="flex-1 rounded-md py-1.5 text-sm font-medium transition-colors"
                  style={
                    view === t.key
                      ? { background: 'var(--bg-card)', color: 'var(--ink-1)', boxShadow: '0 1px 2px rgba(0,0,0,0.12)' }
                      : { color: 'var(--ink-2)' }
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {view === 'cert' && a.certUrl && <MediaImage src={a.certUrl} alt={`${a.title} certificate`} download />}
          {view === 'shield' && a.shieldUrl && <MediaImage src={a.shieldUrl} alt={`${a.title} award`} />}
          {view === 'shields' && a.groupedShields && <ShieldGallery shields={a.groupedShields} />}

          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{a.description}</p>

          {(a.pdfUrl || a.projectSlug || a.projectDemo) && (
            <div className="flex flex-wrap gap-2">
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
          )}
        </div>
      </div>
    </div>
  );
}
