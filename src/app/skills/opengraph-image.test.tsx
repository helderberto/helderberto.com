import { SHARE_CONTENT_TYPE, SHARE_SIZE, toLede } from '@/features/share-image';
import { SKILLS_HEADING, SKILLS_LEDE } from '@/features/skills';
import type { ReactElement } from 'react';
import { assert, describe, expect, it, vi } from 'vitest';
import Image, { alt, contentType, dynamic, size } from './opengraph-image';

const { ImageResponse } = vi.hoisted(() => ({
  ImageResponse: vi.fn<(element: ReactElement, options: unknown) => void>(),
}));

vi.mock('next/og', () => ({ ImageResponse }));

describe('skills opengraph image', () => {
  it('exports PNG metadata at share size with the title as alt', () => {
    expect(alt).toBe(SKILLS_HEADING);
    expect(contentType).toBe(SHARE_CONTENT_TYPE);
    expect(size).toEqual(SHARE_SIZE);
    expect(dynamic).toBe('force-static');
  });

  it('renders the page card', async () => {
    await Image();

    const call = ImageResponse.mock.calls[0];
    assert(call);
    expect(call[0].props).toMatchObject({
      eyebrow: 'skills',
      title: SKILLS_HEADING,
      lede: toLede(SKILLS_LEDE),
    });
  });
});
