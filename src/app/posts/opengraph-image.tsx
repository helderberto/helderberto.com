import { pageCard, renderShareImage, SHARE_CONTENT_TYPE, SHARE_SIZE } from '@/features/share-image';
import { POSTS_HEADING, POSTS_LEDE } from '@/views/posts-view';

const card = pageCard({ eyebrow: 'posts', title: POSTS_HEADING, lede: POSTS_LEDE });

export const dynamic = 'force-static';
export const alt = card.title;
export const size = SHARE_SIZE;
export const contentType = SHARE_CONTENT_TYPE;

export default function Image() {
  return renderShareImage(card);
}
