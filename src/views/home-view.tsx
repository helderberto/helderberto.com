import { PageTransition } from '@/components';
import { FeatureCells, Hero } from '@/features/home';
import { SearchPosts } from '@/features/posts';
import type { Post } from '@/types/post';
import styles from './home-view.module.css';

interface HomeViewProps {
  posts: Post[];
}

export function HomeView({ posts }: HomeViewProps) {
  return (
    <PageTransition>
      <div className={styles.home}>
        <Hero latestPost={posts[0]} />
        <div className={styles.frame}>
          <FeatureCells />
          <section id="writing" aria-label="Blog Posts" className={styles.writing}>
            <SearchPosts initialPosts={posts} />
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
