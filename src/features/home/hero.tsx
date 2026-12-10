import { PageHero } from '@/components';
import type { Post } from '@/types/post';
import Link from 'next/link';
import { ExploreButton } from './explore-button';
import { HERO_HEADLINE, HERO_LEDE } from './home-content';
import styles from './hero.module.css';

interface HeroProps {
  latestPost?: Post;
}

export function Hero({ latestPost }: HeroProps) {
  return (
    <PageHero
      centered
      size="display"
      title={HERO_HEADLINE}
      lede={HERO_LEDE}
      eyebrow={
        latestPost && (
          <Link href={`/posts/${latestPost.slug}`} className={styles.pill}>
            <span className={styles.dot} aria-hidden="true" />
            New post: {latestPost.title} →
          </Link>
        )
      }
      actions={
        <>
          <a href="#writing" className={styles.primary}>
            Read the writing
          </a>
          <ExploreButton />
        </>
      }
    />
  );
}
