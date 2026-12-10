import type { ReactElement } from 'react';
import { assert, describe, expect, it, vi } from 'vitest';
import { renderShareImage } from './render-share-image';
import { ShareCard } from './share-card';
import { SHARE_FONT_FILES } from './share-fonts';
import { SHARE_SIZE } from './share-tokens';

const { ImageResponse } = vi.hoisted(() => ({
  ImageResponse: vi.fn<(element: ReactElement, options: unknown) => void>(),
}));

vi.mock('next/og', () => ({ ImageResponse }));

describe('renderShareImage', () => {
  it('renders the card at share size with the share fonts', async () => {
    await renderShareImage({ eyebrow: 'post', title: 'Hello' });

    const call = ImageResponse.mock.calls[0];
    assert(call);
    const [element, options] = call;
    expect(element.type).toBe(ShareCard);
    expect(element.props).toEqual({ eyebrow: 'post', title: 'Hello' });
    expect(options).toMatchObject(SHARE_SIZE);
    expect((options as { fonts: unknown[] }).fonts).toHaveLength(SHARE_FONT_FILES.length);
  });
});
