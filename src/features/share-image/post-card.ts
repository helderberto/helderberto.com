import type { Post } from '@/types/post';
import { postMeta } from './post-meta';
import type { ShareCardProps } from './share-card';

export function postCard(post: Post): ShareCardProps {
  return { eyebrow: 'post', title: post.title, meta: postMeta(post) };
}
