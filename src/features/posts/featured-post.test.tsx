import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { FEATURED_LABEL, FeaturedPost } from './featured-post';

const post = {
  slug: 'latest',
  title: 'The Latest',
  date: '2026-12-06',
  excerpt: 'Why it matters',
};

describe('FeaturedPost', () => {
  it('links to the post with its title and excerpt', () => {
    render(<FeaturedPost post={post} />);

    const link = screen.getByRole('link', { name: /The Latest/ });
    expect(link).toHaveAttribute('href', '/posts/latest');
    expect(link).toHaveTextContent('Why it matters');
  });

  it('labels the post as the latest with its date', () => {
    render(<FeaturedPost post={post} />);

    expect(screen.getByText(`${FEATURED_LABEL} · Dec 06, 2026`)).toBeInTheDocument();
  });
});
