import type { Post } from '@/types/post';
import Link from 'next/link';
import { formatPostDate } from './format-post-date';
import styles from './post-row.module.css';

interface PostRowProps {
  post: Post;
}

export function PostRow({ post }: Readonly<PostRowProps>) {
  return (
    <li>
      <Link href={`/posts/${post.slug}`} className={styles.row}>
        <time className={styles.date} dateTime={post.date}>
          {formatPostDate(post.date, 'monthDay')}
        </time>
        <span className={styles.title}>{post.title}</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}
