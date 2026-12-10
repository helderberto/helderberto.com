import { PROJECTS_HEADING, PROJECTS_LEDE } from '@/features/projects';
import { pageCard, renderShareImage, SHARE_CONTENT_TYPE, SHARE_SIZE } from '@/features/share-image';

const card = pageCard({ eyebrow: 'projects', title: PROJECTS_HEADING, lede: PROJECTS_LEDE });

export const dynamic = 'force-static';
export const alt = card.title;
export const size = SHARE_SIZE;
export const contentType = SHARE_CONTENT_TYPE;

export default function Image() {
  return renderShareImage(card);
}
