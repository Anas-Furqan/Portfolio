'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { achievementTypeLabel, highlightedAchievements, regularAchievements, type Achievement } from '@/data/achievements';
import { useUrlModal } from '@/lib/useUrlModal';
import { BlurFade } from '@/components/ui/blur-fade';
import SectionHeader from './SectionHeader';

/* Thumbnail: the shield for shield-first awards, otherwise the certificate */
const thumbOf = (a: Achievement) =>
  (a.primaryMedia === 'shield' ? a.shieldUrl : a.certUrl) ?? a.shieldUrl ?? a.groupedShields?.[0]?.url;

function AwardCard({ a, onOpen }: { a: Achievement; onOpen: (id: string, origin: string) => void }) {
  const thumb = thumbOf(a);
  return (
    /* layoutId: the modal morphs out of this card (Motion Primitives "Morphing Dialog") */
    <motion.div layoutId={`morph-award-${a.id}`} style={{ borderRadius: 8 }} className="h-full">
      <button
        type="button"
        onClick={() => onOpen(a.id, `award-${a.id}`)}
        className="card card-hover group flex h-full w-full flex-col p-4 text-left"
      >
        {thumb && (
          <span className="glare relative block h-[clamp(104px,15vh,160px)] w-full overflow-hidden rounded-lg border border-line bg-bg">
            <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="zoom object-cover" />
          </span>
        )}
        <span className="block px-2 pb-1 pt-4">
          <span className="block text-sm text-muted">
            {a.date} · {achievementTypeLabel[a.type]}
          </span>
          <span className="serif mt-1 block text-2xl leading-tight">{a.title}</span>
          <span className="mt-1 block text-sm text-muted">{a.issuer}</span>
        </span>
      </button>
    </motion.div>
  );
}

export default function Achievements() {
  const { open } = useUrlModal('cert');
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section id="awards" className="section-pad">
      <div className="wrap">
        <SectionHeader n="03" title="Awards & certificates" intro="Select one to view the certificate." />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {highlightedAchievements.map((a, i) => (
            <BlurFade as="li" key={a.id} delay={(i % 3) * 0.07}>
              <AwardCard a={a} onOpen={open} />
            </BlurFade>
          ))}
          <AnimatePresence>
            {showAll &&
              regularAchievements.map((a, i) => (
                <motion.li
                  key={a.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : i * 0.07, ease: 'easeOut' }}
                >
                  <AwardCard a={a} onOpen={open} />
                </motion.li>
              ))}
          </AnimatePresence>
        </ul>

        {regularAchievements.length > 0 && (
          <div className="mt-8">
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-outline btn-fill" aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${highlightedAchievements.length + regularAchievements.length}`}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
