import type { Post } from '@/types/post';
import { PageTransition } from '@/components';
import { FeaturedPost, PostsIndex } from '@/features/posts';
import styles from './posts-view.module.css';

export const POSTS_HEADING = 'Notes from the workflow.';
export const POSTS_LEDE = 'Coding agents, testing, reviews, React, and the tooling around them.';

interface PostsViewProps {
  posts: Post[];
}

export function PostsView({ posts }: Readonly<PostsViewProps>) {
  const latest = posts[0];
  const firstYear = posts.at(-1)?.date.slice(0, 4);

  return (
    <PageTransition>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            Writing · {posts.length} posts since {firstYear}
          </p>
          <h1 className={styles.title}>{POSTS_HEADING}</h1>
          <p className={styles.lede}>{POSTS_LEDE}</p>
        </div>
        {latest && <FeaturedPost post={latest} />}
      </section>
      <PostsIndex posts={posts} />
    </PageTransition>
  );
}
