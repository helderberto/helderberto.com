import type { Post } from '@/types/post';
import Link from 'next/link';
import { formatPostDate } from './format-post-date';
import styles from './featured-post.module.css';

export const FEATURED_LABEL = 'Latest';

interface FeaturedPostProps {
  post: Post;
}

export function FeaturedPost({ post }: Readonly<FeaturedPostProps>) {
  return (
    <Link href={`/posts/${post.slug}`} className={styles.card}>
      <span className={styles.label}>
        {FEATURED_LABEL} · {formatPostDate(post.date, 'short')}
      </span>
      <span className={styles.title}>{post.title}</span>
      <span className={styles.excerpt}>{post.excerpt}</span>
      <span className={styles.cta} aria-hidden="true">
        Read the post →
      </span>
    </Link>
  );
}
