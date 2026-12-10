import { pageCard, renderShareImage, SHARE_CONTENT_TYPE, SHARE_SIZE } from '@/features/share-image';
import { SKILLS_HEADING, SKILLS_LEDE } from '@/features/skills';

const card = pageCard({ eyebrow: 'skills', title: SKILLS_HEADING, lede: SKILLS_LEDE });

export const dynamic = 'force-static';
export const alt = card.title;
export const size = SHARE_SIZE;
export const contentType = SHARE_CONTENT_TYPE;

export default function Image() {
  return renderShareImage(card);
}
