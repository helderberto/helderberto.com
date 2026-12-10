import { act, renderHook } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { useActiveHeading } from './use-active-heading';

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

function stubObserver() {
  const observed: Element[] = [];
  const disconnect = vi.fn();
  let callback: Callback = () => {};
  class FakeObserver {
    constructor(cb: Callback) {
      callback = cb;
    }
    observe(element: Element) {
      observed.push(element);
    }
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return {
    observed,
    disconnect,
    report: (entries: Partial<IntersectionObserverEntry>[]) => act(() => callback(entries)),
  };
}

function addHeadings(ids: string[]) {
  return ids.map((id) => {
    const element = document.createElement('h2');
    element.id = id;
    document.body.append(element);
    return element;
  });
}

describe('useActiveHeading', () => {
  it('starts with no active heading', () => {
    stubObserver();
    const { result } = renderHook(() => useActiveHeading(['a', 'b']));

    expect(result.current).toBeUndefined();
  });

  it('observes every heading in the page', () => {
    const { observed } = stubObserver();
    const headings = addHeadings(['a', 'b']);

    renderHook(() => useActiveHeading(['a', 'b']));

    expect(observed).toEqual(headings);
    headings.forEach((heading) => heading.remove());
  });

  it('follows the first heading in view and keeps it once all leave', () => {
    const { report } = stubObserver();
    const [a, b] = addHeadings(['a', 'b']);
    const { result } = renderHook(() => useActiveHeading(['a', 'b']));

    report([{ target: b, isIntersecting: true }]);
    expect(result.current).toBe('b');

    report([
      { target: a, isIntersecting: true },
      { target: b, isIntersecting: true },
    ]);
    expect(result.current).toBe('a');

    report([
      { target: a, isIntersecting: false },
      { target: b, isIntersecting: false },
    ]);
    expect(result.current).toBe('a');
    [a, b].forEach((heading) => heading?.remove());
  });

  it('stops observing on unmount', () => {
    const { disconnect } = stubObserver();
    const { unmount } = renderHook(() => useActiveHeading(['a']));

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });

  it('does nothing without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const { result } = renderHook(() => useActiveHeading(['a']));

    expect(result.current).toBeUndefined();
  });
});
