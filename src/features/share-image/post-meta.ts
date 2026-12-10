import { formatPostDate } from '@/features/posts';
import type { Post } from '@/types/post';
import { MAX_TAGS } from './share-tokens';

export function postMeta(post: Post) {
  const tags = (post.tags ?? []).slice(0, MAX_TAGS);

  return [formatPostDate(post.date, 'medium'), post.readingTime, ...tags]
    .filter(Boolean)
    .join(' · ');
}
