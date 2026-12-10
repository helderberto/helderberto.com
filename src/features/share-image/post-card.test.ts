import { describe, expect, it } from 'vitest';
import { postCard } from './post-card';

describe('postCard', () => {
  it('uses the post eyebrow, title and meta line', () => {
    const card = postCard({
      slug: 'hello',
      title: 'Hello',
      date: '2026-04-09',
      excerpt: '',
      readingTime: '5 min read',
      tags: ['agents'],
    });

    expect(card).toEqual({
      eyebrow: 'post',
      title: 'Hello',
      meta: 'Apr 9, 2026 · 5 min read · agents',
    });
  });
});
