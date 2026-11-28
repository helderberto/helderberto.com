import { act, renderHook } from '@/lib/testing-library';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocationHash } from './use-location-hash';

function Hash() {
  return <p>{useLocationHash() || 'none'}</p>;
}

describe('useLocationHash', () => {
  beforeEach(() => {
    history.replaceState(null, '', '/skills#build');
  });

  it('returns the hash in the browser', () => {
    const { result } = renderHook(() => useLocationHash());

    expect(result.current).toBe('#build');
  });

  it('returns no hash when rendered on the server', () => {
    expect(renderToString(<Hash />)).toContain('none');
  });

  it('follows hash changes', () => {
    const { result } = renderHook(() => useLocationHash());

    act(() => {
      history.replaceState(null, '', '/skills#review');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current).toBe('#review');
  });

  it('follows hash changes a router makes with pushState', () => {
    const navigation = new EventTarget();
    vi.stubGlobal('navigation', navigation);
    const { result } = renderHook(() => useLocationHash());

    act(() => {
      history.pushState(null, '', '/skills#to-pr');
      navigation.dispatchEvent(new Event('currententrychange'));
    });

    expect(result.current).toBe('#to-pr');
  });
});
