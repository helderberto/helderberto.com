import { siteConfig } from '@/config/site';
import * as posts from '@/features/posts';
import { SHARE_CONTENT_TYPE, SHARE_SIZE } from '@/features/share-image';
import type { ReactElement } from 'react';
import { assert, describe, expect, it, vi } from 'vitest';
import Image, { alt, contentType, generateStaticParams, size } from './opengraph-image';

const { ImageResponse } = vi.hoisted(() => ({
  ImageResponse: vi.fn<(element: ReactElement, options: unknown) => void>(),
}));

vi.mock('next/og', () => ({ ImageResponse }));

describe('post opengraph image', () => {
  it('exports PNG metadata at share size', () => {
    expect(alt).toBe(siteConfig.name);
    expect(contentType).toBe(SHARE_CONTENT_TYPE);
    expect(size).toEqual(SHARE_SIZE);
  });

  it('renders the post title, meta line and eyebrow', async () => {
    vi.spyOn(posts, 'getPostBySlug').mockResolvedValue({
      slug: 'hello',
      title: 'Hello World',
      date: '2026-04-09',
      excerpt: '',
      readingTime: '5 min read',
      tags: ['a', 'b', 'c', 'd'],
    });

    await Image({ params: Promise.resolve({ slug: 'hello' }) });

    const call = ImageResponse.mock.calls[0];
    assert(call);
    expect(posts.getPostBySlug).toHaveBeenCalledWith('hello');
    expect(call[0].props).toEqual({
      eyebrow: 'post',
      title: 'Hello World',
      meta: 'Apr 9, 2026 · 5 min read · a · b · c',
    });
  });

  it('generates params for every post', async () => {
    const all = await posts.getAllPosts();

    expect(await generateStaticParams()).toEqual(all.map((post) => ({ slug: post.slug })));
  });
});
