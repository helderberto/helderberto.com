import { useSyncExternalStore } from 'react';

// Next.js links change the hash with pushState, which fires no hashchange.
// The Navigation API reports those too, where the browser has it.
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  window.navigation?.addEventListener('currententrychange', onChange);
  return () => {
    window.removeEventListener('hashchange', onChange);
    window.navigation?.removeEventListener('currententrychange', onChange);
  };
}

const getHash = () => window.location.hash;
const getServerHash = () => '';

export function useLocationHash() {
  return useSyncExternalStore(subscribe, getHash, getServerHash);
}
