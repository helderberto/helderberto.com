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

interface ImageProps {
params: Promise<{ slug: string }>
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;

  return renderShareImage(postCard(await getPostBySlug(slug)));
}
