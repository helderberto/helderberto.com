import { useEffect, useRef } from 'react';

const FALLBACK_REM = 16;

/**
 * Positions the "On this page" marker over the active link with `--marker-y` and `--marker-scale`.
 * `data-marker` is `placed` after the first position and `moved` after the next ones,
 * so the marker only slides between sections and never from the top on first show.
 */
export function useTocMarker(active?: string) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link) {
      return;
    }

    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || FALLBACK_REM;
    nav.style.setProperty('--marker-y', `${link.offsetTop / rem}rem`);
    nav.style.setProperty('--marker-scale', String(link.offsetHeight / rem));
    nav.dataset.marker = nav.dataset.marker ? 'moved' : 'placed';
  }, [active]);

  return ref;
}
