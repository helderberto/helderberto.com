import { useEffect, useRef } from 'react';

export const REVEAL_ATTRIBUTE = 'data-reveal';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Marks the element `armed` once mounted and `played` the first time it scrolls into view.
 * Without JS, IntersectionObserver or with reduced motion it never arms, so the final state shows.
 */
export function useRevealOnce<T extends HTMLElement | SVGElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      typeof IntersectionObserver === 'undefined' ||
      matchMedia(REDUCED_MOTION).matches
    ) {
      return;
    }

    element.setAttribute(REVEAL_ATTRIBUTE, 'armed');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        element.setAttribute(REVEAL_ATTRIBUTE, 'played');
        observer.disconnect();
      }
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}
