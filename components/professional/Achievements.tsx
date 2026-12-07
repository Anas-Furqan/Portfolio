'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { achievementTypeLabel, highlightedAchievements, regularAchievements, type Achievement } from '@/data/achievements';
import { useUrlModal } from '@/lib/useUrlModal';
import SectionHeader from './SectionHeader';

function AwardCard({ a, onOpen, i }: { a: Achievement; onOpen: (id: string) => void; i: number }) {
  return (
    <li data-reveal style={{ '--d': `${(i % 3) * 70}ms` } as CSSProperties}>
      <button type="button" onClick={() => onOpen(a.id)} className="card card-hover flex h-full w-full flex-col p-6 text-left">
        <span className="text-sm text-muted">
          {a.date} · {achievementTypeLabel[a.type]}
        </span>
        <span className="mt-2 text-lg font-medium leading-snug">{a.title}</span>
        <span className="mt-2 text-sm text-muted">{a.issuer}</span>
      </button>
    </li>
  );
}

export default function Achievements() {
  const { open } = useUrlModal('cert');
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? [...highlightedAchievements, ...regularAchievements] : highlightedAchievements;

  return (
    <section id="awards" className="section-pad">
      <div className="wrap">
        <SectionHeader n="03" title="Awards & certificates" intro="Select one to view the certificate." />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => <AwardCard key={a.id} a={a} onOpen={open} i={i} />)}
        </ul>

        {regularAchievements.length > 0 && (
          <div className="mt-12">
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-outline" aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${highlightedAchievements.length + regularAchievements.length}`}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
