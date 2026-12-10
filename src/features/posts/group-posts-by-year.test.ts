import type { Post } from '@/types/post';
import { describe, expect, it, vi } from 'vitest';
import { groupPostsByYear } from './group-posts-by-year';

const post = (slug: string, date: string): Post => ({ slug, title: slug, date, excerpt: '' });

describe('groupPostsByYear', () => {
  it('groups posts by year, newest year first, keeping post order', () => {
    const groups = groupPostsByYear([
      post('a', '2023-05-01'),
      post('b', '2024-01-02'),
      post('c', '2023-02-01'),
    ]);

    expect(groups.map(({ year, posts }) => [year, posts.map((p) => p.slug)])).toEqual([
      ['2024', ['b']],
      ['2023', ['a', 'c']],
    ]);
  });

  it('keeps Jan 1 in its own year west of UTC', () => {
    vi.stubEnv('TZ', 'America/Sao_Paulo');

    expect(groupPostsByYear([post('a', '2024-01-01')])[0]?.year).toBe('2024');
  });

  it('returns no groups for no posts', () => {
    expect(groupPostsByYear([])).toEqual([]);
  });
});
