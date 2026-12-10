import { act, render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { TOC_LABEL, TableOfContents } from './table-of-contents';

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

  describe('disclosure', () => {
    const stubWide = (matches: boolean) =>
      vi.stubGlobal('matchMedia', () => ({
        matches,
        addEventListener() {},
        removeEventListener() {},
      }));

    it('collapses behind its label on narrow screens and opens on demand', async () => {
      stubWide(false);
      const user = userEvent.setup();
      render(<TableOfContents headings={headings} />);

      const disclosure = screen.getByRole('group');
      expect(disclosure).not.toHaveAttribute('open');

      await user.click(screen.getByText(TOC_LABEL));
      expect(disclosure).toHaveAttribute('open');
    });

    it('closes after choosing a section on narrow screens', async () => {
      stubWide(false);
      const user = userEvent.setup();
      render(<TableOfContents headings={headings} />);
      await user.click(screen.getByText(TOC_LABEL));

      await user.click(screen.getByRole('link', { name: 'Two' }));

      expect(screen.getByRole('group')).not.toHaveAttribute('open');
    });

    it('stays open as a sidebar on wide screens', () => {
      stubWide(true);
      render(<TableOfContents headings={headings} />);

      expect(screen.getByRole('group')).toHaveAttribute('open');
      expect(screen.getByText(TOC_LABEL)).toHaveAttribute('tabindex', '-1');
    });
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
      expect(nav.style.getPropertyValue('--marker-y')).toBe('4rem');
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
