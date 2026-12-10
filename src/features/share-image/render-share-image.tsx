import { ImageResponse } from 'next/og';
import { ShareCard } from './share-card';
import type { ShareCardProps } from './share-card';
import { loadShareFonts } from './share-fonts';
import { SHARE_SIZE } from './share-tokens';

export async function renderShareImage(card: ShareCardProps) {
  return new ImageResponse(<ShareCard {...card} />, {
    ...SHARE_SIZE,
    fonts: await loadShareFonts(),
  });
}
