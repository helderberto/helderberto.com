import type { Post } from '@/types/post';
import Link from 'next/link';
import styles from './writing-list.module.css';

export const WRITING_LIMIT = 3;
export const WRITING_INTRO = 'Agents, testing, reviews, and the tooling around them.';

const formatRowDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' });

interface WritingListProps {
  posts: Post[];
}

export function WritingList({ posts }: WritingListProps) {
  return (
    <section id="writing" className={styles.writing} aria-labelledby="writing-title">
      <div className={styles.intro}>
        <h2 id="writing-title" className={styles.title}>
          Writing
        </h2>
        <p className={styles.text}>{WRITING_INTRO}</p>
      </div>
      <ul className={styles.list}>
        {posts.slice(0, WRITING_LIMIT).map((post) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className={styles.row}>
              <time className={styles.date} dateTime={post.date}>
                {formatRowDate(post.date)}
              </time>
              <span>{post.title}</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
