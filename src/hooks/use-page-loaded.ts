import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('load', onChange);
  return () => window.removeEventListener('load', onChange);
};
const getSnapshot = () => document.readyState === 'complete';
const getServerSnapshot = () => false;

/** True once the window `load` event has fired, so non-critical work waits for it. */
export function usePageLoaded() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
