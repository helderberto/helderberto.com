import { render, screen, within } from '@/lib/testing-library';
import type { Post } from '@/types/post';
import { describe, expect, it, vi } from 'vitest';
import { WRITING_INTRO, WRITING_LIMIT, WritingList } from './writing-list';

const makePost = (index: number): Post => ({
  slug: `post-${index}`,
  title: `Post ${index}`,
  date: `2025-12-0${index}`,
  excerpt: '',
});

const posts = [6, 5, 4, 3, 2].map(makePost);

describe('WritingList', () => {
  it('titles the section and introduces it', () => {
    render(<WritingList posts={posts} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Writing' })).toBeInTheDocument();
    expect(screen.getByText(WRITING_INTRO)).toBeInTheDocument();
  });

  it('links each post by title', () => {
    render(<WritingList posts={posts} />);

    expect(screen.getByRole('link', { name: /Post 6/ })).toHaveAttribute('href', '/posts/post-6');
  });

  it('shows the date as month and day', () => {
    vi.stubEnv('TZ', 'Pacific/Honolulu');
    render(<WritingList posts={posts} />);

    const first = screen.getAllByRole('listitem')[0];
    expect(first && within(first).getByText('Dec 06')).toHaveAttribute('datetime', '2025-12-06');
  });

  it('keeps only the latest posts', () => {
    render(<WritingList posts={posts} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(WRITING_LIMIT);
    expect(screen.queryByRole('link', { name: /Post 2/ })).not.toBeInTheDocument();
  });

  it('can be reached from the hero', () => {
    render(<WritingList posts={posts} />);

    expect(screen.getByRole('region', { name: 'Writing' })).toHaveAttribute('id', 'writing');
  });
});
