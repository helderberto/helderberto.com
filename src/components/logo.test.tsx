import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { Logo, Wordmark } from './logo';

describe('Logo', () => {
  it('is decorative by default', () => {
    render(<Logo />);
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });

  it('exposes a name when labelled', () => {
    render(<Logo label="helderberto" />);
    expect(screen.getByRole('img', { name: 'helderberto' })).toBeInTheDocument();
  });

  it('draws the h as a git graph with the tuned stroke', () => {
    render(<Logo size={24} />);
    const mark = screen.getByRole('img', { hidden: true });
    expect(mark).toHaveAttribute('viewBox', '0 0 64 64');
    expect(mark.querySelector('g')).toHaveAttribute('stroke-width', '6');
    expect(mark.querySelectorAll('circle')).toHaveLength(3);
  });

  it('sizes in rem', () => {
    render(<Logo size={32} />);
    expect(screen.getByRole('img', { hidden: true })).toHaveStyle({
      width: '2rem',
      height: '2rem',
    });
  });
});

describe('Wordmark', () => {
  it('spells helderberto without a trailing dot', () => {
    render(<Wordmark />);
    expect(screen.getByText('helderberto')).toBeInTheDocument();
  });
});

describe('Logo hollow fill', () => {
  it('defaults to the page background and can be overridden', () => {
    const css = readFileSync(join(__dirname, 'logo.module.css'), 'utf8');
    expect(css).toContain('fill: var(--logo-hollow, var(--bg))');
  });
});
