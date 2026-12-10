import { render, screen } from '@/lib/testing-library';
import * as posts from '@/features/posts';
import { describe, expect, it, vi } from 'vitest';
import PostsPage, { metadata } from './page';

describe('PostsPage', () => {
  it('renders the index from all posts', async () => {
    vi.spyOn(posts, 'getAllPosts').mockResolvedValue([
      { slug: 'a', title: 'Alpha', date: '2024-01-01', excerpt: '' },
    ]);

    render(await PostsPage());

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Alpha/ }).length).toBeGreaterThan(0);
  });

  it('sets the title and canonical url', () => {
    expect(metadata.title).toBe('Posts');
    expect(metadata.alternates?.canonical).toBe('/posts');
  });
});
