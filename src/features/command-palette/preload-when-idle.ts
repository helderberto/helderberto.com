interface PreloadWhenIdleOptions {
  preload: () => unknown;
  win?: Window;
}

// Loads after the page so the first paint never waits on it, yet the first ⌘K finds it ready.
export function preloadWhenIdle({ preload, win = window }: PreloadWhenIdleOptions) {
  // Safari has no requestIdleCallback; a timeout still runs after load.
  const schedule = () => {
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(() => preload());
      return;
    }
    win.setTimeout(preload, 1);
  };

  if (win.document.readyState === 'complete') {
    schedule();
    return () => {};
  }

  win.addEventListener('load', schedule, { once: true });
  return () => win.removeEventListener('load', schedule);
}
