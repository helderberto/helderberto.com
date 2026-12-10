import { act, render, screen } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { REVEAL_ATTRIBUTE, useRevealOnce } from './use-reveal-once';

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

function stubObserver() {
  const disconnect = vi.fn();
  let callback: Callback = () => {};
  class FakeObserver {
    constructor(cb: Callback) {
      callback = cb;
    }
    observe = vi.fn();
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return {
    disconnect,
    report: (isIntersecting: boolean) => act(() => callback([{ isIntersecting }])),
  };
}

function stubMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduce && query === '(prefers-reduced-motion: reduce)',
  }));
}

function Probe() {
  const ref = useRevealOnce<HTMLDivElement>();
  return <div ref={ref} data-testid="probe" />;
}

describe('useRevealOnce', () => {
  it('arms the element until it scrolls into view', () => {
    stubMotion(false);
    stubObserver();
    render(<Probe />);

    expect(screen.getByTestId('probe')).toHaveAttribute(REVEAL_ATTRIBUTE, 'armed');
  });

  it('plays once the element intersects and stops observing', () => {
    stubMotion(false);
    const { report, disconnect } = stubObserver();
    render(<Probe />);

    report(true);

    expect(screen.getByTestId('probe')).toHaveAttribute(REVEAL_ATTRIBUTE, 'played');
    expect(disconnect).toHaveBeenCalled();
  });

  it('stays armed while the element is out of view', () => {
    stubMotion(false);
    const { report } = stubObserver();
    render(<Probe />);

    report(false);

    expect(screen.getByTestId('probe')).toHaveAttribute(REVEAL_ATTRIBUTE, 'armed');
  });

  it('leaves the final state when motion is reduced', () => {
    stubMotion(true);
    stubObserver();
    render(<Probe />);

    expect(screen.getByTestId('probe')).not.toHaveAttribute(REVEAL_ATTRIBUTE);
  });

  it('leaves the final state without IntersectionObserver', () => {
    stubMotion(false);
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Probe />);

    expect(screen.getByTestId('probe')).not.toHaveAttribute(REVEAL_ATTRIBUTE);
  });
});
