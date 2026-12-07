'use client';

/* Project screenshots: 2-column grid; a picture opens in the same panel style as the certificate
   modal, morphing out of its thumbnail. Esc / backdrop closes, page scroll is locked while open. */
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';

export default function ProjectGallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open === null) return;
    const root = document.documentElement;
    const prevFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    root.classList.add('scroll-locked');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('scroll-locked');
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((src, i) => (
          <BlurFade as="li" key={src} delay={(i % 2) * 0.07}>
            <motion.button
              type="button"
              layoutId={`gallery-${src}`}
              onClick={() => setOpen(i)}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface"
              style={{ borderRadius: 8 }}
              aria-label={`Open screenshot ${i + 1} of ${name}`}
            >
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 380px, 50vw" className="zoom object-cover object-top" />
            </motion.button>
          </BlurFade>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              className="absolute inset-0"
              style={{ background: 'var(--overlay)' }}
              onClick={() => setOpen(null)}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${name} screenshot ${open + 1}`}
              ref={panelRef}
              tabIndex={-1}
              layoutId={`gallery-${images[open]}`}
              transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
              className="modal-panel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden outline-none"
              style={{ borderRadius: 16 }}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-6 py-3">
                <p className="text-sm text-muted">
                  {name} · {open + 1} / {images.length}
                </p>
                <button type="button" onClick={() => setOpen(null)} className="icon-btn" aria-label="Close">
                  <X size={18} />
                </button>
              </div>
              <div className="relative min-h-0 flex-1 bg-surface">
                <Image
                  src={images[open]}
                  alt={`${name} screenshot ${open + 1}`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="mx-auto h-auto max-h-[calc(90vh-56px)] w-auto object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
