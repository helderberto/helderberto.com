import { aboutHeadline } from '@/features/about';
import * as posts from '@/features/posts';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import AboutPage, { metadata } from './page';

describe('AboutPage', () => {
  it('renders the about page with the post count from the posts feature', async () => {
    vi.spyOn(posts, 'getAllPosts').mockResolvedValue([
      { slug: 'a', title: 'A', date: '2020-05-01', excerpt: '' },
      { slug: 'b', title: 'B', date: '2024-05-01', excerpt: '' },
    ]);

    render(await AboutPage());

    expect(screen.getByRole('heading', { level: 1, name: aboutHeadline })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Facts' })).toHaveTextContent('2posts since 2020');
  });

  it('renders the about.md prose', async () => {
    render(await AboutPage());

    expect(screen.getByRole('region', { name: 'The longer version' })).toHaveTextContent(
      'Senior Software Engineer',
    );
  });

  it('sets the canonical url', () => {
    expect(metadata.alternates?.canonical).toBe('/about');
  });
});
