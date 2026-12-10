import { useEffect, useState } from 'react';

/** Tracks which heading is the first one in view, for the "On this page" outline. */
export function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string>();
  const key = ids.join('\n');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const headings = key.split('\n');
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            visible.add(target.id);
          } else {
            visible.delete(target.id);
          }
        }
        const first = headings.find((id) => visible.has(id));
        if (first) {
          setActive(first);
        }
      },
      { rootMargin: '0px 0px -70% 0px' },
    );

    for (const id of headings) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [key]);

  return active;
}
