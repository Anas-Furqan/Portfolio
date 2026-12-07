'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { achievementTypeLabel, highlightedAchievements, regularAchievements, type Achievement } from '@/data/achievements';
import { useUrlModal } from '@/lib/useUrlModal';
import SectionHeader from './SectionHeader';

/* Thumbnail: the shield for shield-first awards, otherwise the certificate */
const thumbOf = (a: Achievement) =>
  (a.primaryMedia === 'shield' ? a.shieldUrl : a.certUrl) ?? a.shieldUrl ?? a.groupedShields?.[0]?.url;

function AwardCard({ a, onOpen, i }: { a: Achievement; onOpen: (id: string) => void; i: number }) {
  const thumb = thumbOf(a);
  return (
    <li data-reveal style={{ '--d': `${(i % 3) * 70}ms` } as CSSProperties}>
      <button type="button" onClick={() => onOpen(a.id)} className="card card-hover group flex h-full w-full flex-col p-4 text-left">
        {thumb && (
          <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-bg">
            <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="zoom object-cover" />
          </span>
        )}
        <span className="block px-2 pb-2 pt-6">
          <span className="block text-sm text-muted">
            {a.date} · {achievementTypeLabel[a.type]}
          </span>
          <span className="serif mt-2 block text-2xl leading-tight">{a.title}</span>
          <span className="mt-2 block text-sm text-muted">{a.issuer}</span>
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
