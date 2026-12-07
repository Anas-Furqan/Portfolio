'use client';

import { Suspense, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { getAchievement } from '@/data/achievements';
import { getMorphOrigin, markModalClosed, useUrlModal } from '@/lib/useUrlModal';
import AchievementModal from './AchievementModal';

/** Opens the certificate named in ?cert=<id>. Mount once per page. */
function Controller() {
  const id = useSearchParams().get('cert');
  const { close } = useUrlModal('cert');
  const achievement = id ? getAchievement(id) ?? null : null;

  useEffect(() => {
    if (!id) markModalClosed();
    else if (!achievement) close(); // unknown id: drop it from the URL
  }, [id, achievement, close]);

  return (
    <AnimatePresence>
      {achievement && (
        <AchievementModal key={achievement.id} achievement={achievement} onClose={close} origin={getMorphOrigin()} />
      )}
    </AnimatePresence>
  );
}

export default function CertificateModal() {
  return (
    <Suspense fallback={null}>
      <Controller />
    </Suspense>
  );
}
