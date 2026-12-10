import { siteConfig } from '@/config/site';
import { getPostBySlug } from '@/features/posts';
import {
  postCard,
  renderShareImage,
  SHARE_CONTENT_TYPE,
  SHARE_SIZE,
} from '@/features/share-image';

export { generateStaticParams } from './page';

export const alt = siteConfig.name;
export const size = SHARE_SIZE;
export const contentType = SHARE_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return renderShareImage(postCard(await getPostBySlug(slug)));
}
