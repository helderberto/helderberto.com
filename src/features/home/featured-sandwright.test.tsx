import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { FeaturedSandwright } from './featured-sandwright';
import { SANDWRIGHT } from './sandwright-content';

describe('FeaturedSandwright', () => {
  it('introduces sandwright under a heading', () => {
    render(<FeaturedSandwright />);

    expect(screen.getByRole('heading', { level: 2, name: SANDWRIGHT.title })).toBeInTheDocument();
    expect(screen.getByText(SANDWRIGHT.text)).toBeInTheDocument();
  });

  it('links to the repository', () => {
    render(<FeaturedSandwright />);

    const link = screen.getByRole('link', { name: SANDWRIGHT.cta });
    expect(link).toHaveAttribute('href', SANDWRIGHT.href);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('shows the live terminal', () => {
    render(<FeaturedSandwright />);

    expect(screen.getByRole('figure', { name: /sandwright terminal/i })).toBeInTheDocument();
  });
});
