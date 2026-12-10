import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { POSTS_HEADING, PostsView } from './posts-view';

const posts = [
  { slug: 'new', title: 'Newest', date: '2026-12-06', excerpt: 'Fresh' },
  { slug: 'old', title: 'Oldest', date: '2019-01-02', excerpt: '' },
];

describe('PostsView', () => {
  it('has the page heading and counts posts since the first year', () => {
    render(<PostsView posts={posts} />);

    expect(screen.getByRole('heading', { level: 1, name: POSTS_HEADING })).toBeInTheDocument();
    expect(screen.getByText('Writing · 2 posts since 2019')).toBeInTheDocument();
  });

  it('features the latest post', () => {
    render(<PostsView posts={posts} />);

    const [featured] = screen.getAllByRole('link', { name: /Newest/ });
    expect(featured).toHaveAttribute('href', '/posts/new');
    expect(screen.getByText('Fresh')).toBeInTheDocument();
  });

  it('lists every post in the index', () => {
    render(<PostsView posts={posts} />);

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Oldest/ })).toBeInTheDocument();
  });

  it('shows no featured post without posts', () => {
    render(<PostsView posts={[]} />);

    expect(screen.queryByText('Read the post →')).not.toBeInTheDocument();
  });
});
