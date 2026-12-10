import { siteConfig } from '@/config/site';
import { HERO_LEDE } from '@/features/home';
import { pageCard, renderShareImage, SHARE_CONTENT_TYPE, SHARE_SIZE } from '@/features/share-image';

const card = pageCard({ eyebrow: 'home', title: siteConfig.title, lede: HERO_LEDE });

export const dynamic = 'force-static';
export const alt = card.title;
export const size = SHARE_SIZE;
export const contentType = SHARE_CONTENT_TYPE;

export default function Image() {
  return renderShareImage(card);
}
