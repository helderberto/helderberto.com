import { act, render, screen } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { TableOfContents } from './table-of-contents';

const headings = [
  { id: 'one', text: 'One' },
  { id: 'two', text: 'Two' },
  { id: 'three', text: 'Three' },
  { id: 'four', text: 'Four' },
];

describe('TableOfContents', () => {
  it('links to each heading from four headings up', () => {
    render(<TableOfContents headings={headings} />);

    expect(screen.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '#one',
      '#two',
      '#three',
      '#four',
    ]);
  });

  it('marks the heading in view as the current location', () => {
    let report: (entries: Partial<IntersectionObserverEntry>[]) => void = () => {};
    class FakeObserver {
      constructor(callback: typeof report) {
        report = callback;
      }
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    const target = document.createElement('h2');
    target.id = 'three';
    document.body.append(target);
    render(<TableOfContents headings={headings} />);

    act(() => report([{ target, isIntersecting: true }]));

    expect(screen.getByRole('link', { name: 'Three' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    expect(screen.getByRole('link', { name: 'One' })).not.toHaveAttribute('aria-current');
    target.remove();
  });

  it('renders nothing below four headings', () => {
    const { container } = render(<TableOfContents headings={headings.slice(0, 3)} />);

    expect(container).toBeEmptyDOMElement();
  });

  describe('marker', () => {
    function stubActive() {
      let report: (entries: Partial<IntersectionObserverEntry>[]) => void = () => {};
      class FakeObserver {
        constructor(callback: typeof report) {
          report = callback;
        }
        observe() {}
        disconnect() {}
      }
      vi.stubGlobal('IntersectionObserver', FakeObserver);
      const targets = headings.map(({ id }) => {
        const target = document.createElement('h2');
        target.id = id;
        document.body.append(target);
        return target;
      });
      const activate = (index: number) =>
        act(() =>
          report(targets.map((target, at) => ({ target, isIntersecting: at === index }))),
        );
      return { activate, cleanup: () => targets.forEach((target) => target.remove()) };
    }

    it('stays unplaced until a section is active', () => {
      render(<TableOfContents headings={headings} />);

      expect(screen.getByRole('navigation')).not.toHaveAttribute('data-marker');
    });

    it('places the marker on the active link', () => {
      vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockReturnValue(64);
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(32);
      const { activate, cleanup } = stubActive();
      render(<TableOfContents headings={headings} />);

      activate(2);

      const nav = screen.getByRole('navigation');
      expect(nav.style.getPropertyValue('--marker-y')).toBe('64px');
      expect(nav.style.getPropertyValue('--marker-scale')).toBe('2');
      expect(nav).toHaveAttribute('data-marker', 'placed');
      cleanup();
    });

    it('slides once it has been placed', () => {
      const { activate, cleanup } = stubActive();
      render(<TableOfContents headings={headings} />);

      activate(0);
      activate(1);

      expect(screen.getByRole('navigation')).toHaveAttribute('data-marker', 'moved');
      cleanup();
    });
  });
});
