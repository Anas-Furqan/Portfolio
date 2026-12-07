'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

/*
 * Modal state lives in the URL (?cert=<id>) so it survives refresh,
 * can be shared, and the browser Back button closes it.
 *
 * `openedInApp` tells close() whether the previous history entry is the
 * same page without the modal (then go back) or whether the user landed
 * on the deep link directly (then replace, so Back still leaves the site).
 */
let openedInApp = false;

export function markModalClosed() {
  openedInApp = false;
}

export function useUrlModal(key: string) {
  const router = useRouter();

  const open = useCallback(
    (value: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set(key, value);
      openedInApp = true;
      router.push(url.pathname + url.search, { scroll: false });
    },
    [key, router],
  );

  const close = useCallback(() => {
    if (openedInApp) {
      openedInApp = false;
      router.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete(key);
    router.replace(url.pathname + url.search, { scroll: false });
  }, [key, router]);

  return { open, close };
}
