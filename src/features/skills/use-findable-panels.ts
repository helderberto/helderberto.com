import { useEffect, useEffectEvent, useRef } from 'react';

interface FindablePanelsOptions {
  selected: number;
  onFind: (index: number) => void;
}

// React renders `hidden` as a boolean, so hidden panels switch to
// `until-found` after each render. Find in page then searches them and fires
// `beforematch` on the panel it is about to reveal.
export function useFindablePanels({ selected, onFind }: FindablePanelsOptions) {
  const panelsRef = useRef<(HTMLElement | null)[]>([]);
  const find = useEffectEvent(onFind);

  useEffect(() => {
    panelsRef.current.forEach((panel) => {
      if (panel?.hidden) {
        panel.setAttribute('hidden', 'until-found');
      }
    });
  }, [selected]);

  useEffect(() => {
    const removers = panelsRef.current.map((panel, index) => {
      const listener = () => find(index);
      panel?.addEventListener('beforematch', listener);
      return () => panel?.removeEventListener('beforematch', listener);
    });
    return () => removers.forEach((remove) => remove());
  }, []);

  return panelsRef;
}
