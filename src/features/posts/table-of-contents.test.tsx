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
});
