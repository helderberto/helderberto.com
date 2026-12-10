import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import NotFound, { NOT_FOUND_HEADING, metadata } from './not-found';

describe('NotFound', () => {
  it('explains the page is missing in its main heading', () => {
    render(<NotFound />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(NOT_FOUND_HEADING);
  });

  it('links back home', () => {
    render(<NotFound />);

    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });

  it('titles the page', () => {
    expect(metadata.title).toBe('Page Not Found');
  });
});
