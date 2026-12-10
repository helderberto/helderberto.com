import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { TERMINAL_LINES } from './sandwright-content';
import { Terminal } from './terminal';

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('Terminal', () => {
  it('is a labelled figure', () => {
    render(<Terminal />);

    expect(screen.getByRole('figure', { name: /sandwright terminal/i })).toBeInTheDocument();
  });

  it('prints every line of the session', () => {
    render(<Terminal />);

    const figure = screen.getByRole('figure');
    for (const { segments } of TERMINAL_LINES) {
      expect(figure).toHaveTextContent(collapse(segments.map(({ text }) => text).join('')));
    }
  });

  it('scrolls long lines in a keyboard-reachable region', () => {
    render(<Terminal />);

    expect(screen.getByRole('region', { name: /sandwright terminal output/i })).toHaveAttribute(
      'tabindex',
      '0',
    );
  });

  it('keeps Mocha colours in both themes', () => {
    render(<Terminal />);

    expect(screen.getByRole('figure')).toHaveClass('dark');
  });
});
