import { act, renderHook } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { useMediaQuery } from './use-media-query';

const stubMatchMedia = (initial: boolean) => {
  const listeners = new Set<() => void>();
  const query = {
    matches: initial,
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal('matchMedia', () => query);
  return (matches: boolean) => {
    query.matches = matches;
    listeners.forEach((listener) => listener());
  };
};

describe('useMediaQuery', () => {
  it('reports whether the query matches and follows changes', () => {
    const change = stubMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(min-width: 64rem)'));
    expect(result.current).toBe(false);

    act(() => change(true));

    expect(result.current).toBe(true);
  });
});
