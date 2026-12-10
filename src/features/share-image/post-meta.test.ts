import type { Post } from '@/types/post';
import { describe, expect, it } from 'vitest';
import { postMeta } from './post-meta';
import { MAX_TAGS } from './share-tokens';

const post: Post = {
  slug: 'hello',
  title: 'Hello',
  date: '2026-04-09',
  excerpt: '',
  readingTime: '5 min read',
};

describe('postMeta', () => {
  it('joins the date and the reading time', () => {
    expect(postMeta(post)).toBe('Apr 9, 2026 · 5 min read');
  });

  it('appends the tags', () => {
    expect(postMeta({ ...post, tags: ['agents'] })).toBe('Apr 9, 2026 · 5 min read · agents');
  });

  it('caps the tags', () => {
    const tags = Array.from({ length: MAX_TAGS + 2 }, (_, index) => `tag${index}`);
    const parts = postMeta({ ...post, tags }).split(' · ');

    expect(parts.slice(2)).toEqual(tags.slice(0, MAX_TAGS));
  });

  it('skips a missing reading time', () => {
    expect(postMeta({ ...post, readingTime: undefined })).toBe('Apr 9, 2026');
  });
});
