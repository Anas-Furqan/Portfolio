'use client';

import type React from 'react';
import { useState } from 'react';
import { Award, ChevronDown, FileText, Medal, Shield, Star, Trophy, type LucideIcon } from 'lucide-react';
import { achievementTypeLabel, highlightedAchievements, regularAchievements, type Achievement } from '@/data/achievements';
import { useUrlModal } from '@/lib/useUrlModal';

const typeIcons: Record<Achievement['type'], LucideIcon> = {
  'hackathon-win': Trophy,
  'hackathon-runner': Trophy,
  competition: Award,
  certificate: FileText,
  scholarship: Star,
  recognition: Shield,
  academic: FileText,
  group: Medal,
};

function AwardCard({ a, onOpen, i }: { a: Achievement; onOpen: (id: string) => void; i: number }) {
  const Icon = typeIcons[a.type];
  return (
    <li data-reveal style={{ '--d': `${(i % 3) * 70}ms` } as React.CSSProperties}>
      <button
        type="button"
        onClick={() => onOpen(a.id)}
        className="card card-hover group flex h-full w-full items-start gap-4 p-5 text-left"
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
          aria-hidden
        >
          <Icon size={17} />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-xs" style={{ color: 'var(--ink-3)' }}>
            {achievementTypeLabel[a.type]} · {a.date}
          </span>
          <span className="mt-1 block font-semibold leading-snug">{a.title}</span>
          <span className="mt-0.5 block text-sm" style={{ color: 'var(--ink-2)' }}>{a.issuer}</span>
        </span>
      </button>
    </li>
  );
}

export default function Achievements() {
  const { open } = useUrlModal('cert');
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? [...highlightedAchievements, ...regularAchievements] : highlightedAchievements;

  return (
    <section id="awards" className="section-pad" style={{ background: 'var(--bg-elevated)' }}>
      <div className="wrap">
        <p className="label mb-3" data-reveal>Awards</p>
        <h2 className="heading" data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>Awards & certificates</h2>
        <p className="mt-2 mb-10 text-sm" style={{ color: 'var(--ink-2)' }}>
          Select one to view the certificate.
        </p>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => <AwardCard key={a.id} a={a} onOpen={open} i={i} />)}
        </ul>

        {regularAchievements.length > 0 && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-ghost" aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${highlightedAchievements.length + regularAchievements.length}`}
              <ChevronDown size={16} className={showAll ? 'rotate-180' : ''} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
