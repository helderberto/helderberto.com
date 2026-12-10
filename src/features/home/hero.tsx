import type { Post } from '@/types/post';
import Link from 'next/link';
import { ExploreButton } from './explore-button';
import { HERO_HEADLINE, HERO_LEDE } from './home-content';
import styles from './hero.module.css';

interface HeroProps {
  latestPost?: Post;
}

const CORNERS = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const;

export function Hero({ latestPost }: HeroProps) {
  return (
    <div className={styles.band}>
      <section className={styles.hero}>
        {CORNERS.map((corner) => (
          <span key={corner} className={`${styles.corner} ${styles[corner]}`} aria-hidden="true">
            +
          </span>
        ))}
        <div className={styles.content}>
          {latestPost && (
            <Link href={`/posts/${latestPost.slug}`} className={styles.pill}>
              <span className={styles.dot} aria-hidden="true" />
              New post: {latestPost.title} →
            </Link>
          )}
          <h1 className={styles.headline}>{HERO_HEADLINE}</h1>
          <p className={styles.lede}>{HERO_LEDE}</p>
          <div className={styles.actions}>
            <a href="#writing" className={styles.primary}>
              Read the writing
            </a>
            <ExploreButton />
          </div>
        </div>
      </section>
    </div>
  );
}
