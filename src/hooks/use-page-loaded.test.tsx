import { act, renderHook } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { usePageLoaded } from './use-page-loaded';

describe('usePageLoaded', () => {
  it('is true when the page has already loaded', () => {
    const { result } = renderHook(() => usePageLoaded());

    expect(result.current).toBe(true);
  });

  it('turns true on the window load event', () => {
    const readyState = vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    const { result } = renderHook(() => usePageLoaded());
    expect(result.current).toBe(false);

    readyState.mockReturnValue('complete');
    act(() => {
      window.dispatchEvent(new Event('load'));
    });

    expect(result.current).toBe(true);
  });
});
