import { describe, expect, it, vi } from 'vitest';
import { preloadWhenIdle } from './preload-when-idle';

const fakeWindow = (readyState: DocumentReadyState) => {
  const target = new EventTarget();
  return Object.assign(target, {
    document: { readyState },
    requestIdleCallback: (callback: () => void) => {
      callback();
      return 1;
    },
  }) as unknown as Window;
};

describe('preloadWhenIdle', () => {
  it('preloads at idle once the page has loaded', () => {
    const preload = vi.fn();
    const win = fakeWindow('loading');

    preloadWhenIdle({ preload, win });
    expect(preload).not.toHaveBeenCalled();

    win.dispatchEvent(new Event('load'));
    expect(preload).toHaveBeenCalledTimes(1);
  });

  it('preloads at idle straight away when the page already loaded', () => {
    const preload = vi.fn();

    preloadWhenIdle({ preload, win: fakeWindow('complete') });

    expect(preload).toHaveBeenCalledTimes(1);
  });

  it('falls back to a timeout without requestIdleCallback', () => {
    vi.useFakeTimers();
    const preload = vi.fn();
    const win = Object.assign(new EventTarget(), {
      document: { readyState: 'complete' },
      setTimeout: globalThis.setTimeout,
    }) as unknown as Window;

    preloadWhenIdle({ preload, win });
    vi.runAllTimers();

    expect(preload).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('stops waiting when cleaned up before load', () => {
    const preload = vi.fn();
    const win = fakeWindow('loading');

    const cleanup = preloadWhenIdle({ preload, win });
    cleanup();
    win.dispatchEvent(new Event('load'));

    expect(preload).not.toHaveBeenCalled();
  });
});
