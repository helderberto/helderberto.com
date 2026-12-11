import { Logo, PageHero } from '@/components';
import { siteConfig } from '@/config/site';
import Link from 'next/link';
import { CopyLinkButton } from './copy-link-button';
import { formatPostDate } from './format-post-date';
import styles from './post-header.module.css';

interface PostHeaderProps {
  title: string;
  date: string;
  excerpt?: string;
  tags?: string[];
  readingTime?: string;
}

const NO_TAGS: string[] = [];

export function PostHeader({ title, date, excerpt, tags = NO_TAGS, readingTime }: PostHeaderProps) {
  return (
    <PageHero
      titleId="post-title"
      title={title}
      lede={excerpt}
      eyebrow={
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/posts" className={styles.back}>
            ← Writing
          </Link>
          {tags.length > 0 && (
            <>
              <span className={styles.slash} aria-hidden="true">
                /
              </span>
              <ul aria-label="Tags" className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </>
          )}
        </nav>
      }
      actions={
        <div className={styles.author}>
          <span className={styles.tile}>
            <Logo size={40} />
          </span>
          <span className={styles.who}>
            <span className={styles.name}>{siteConfig.author.name}</span>
            <span className={styles.meta}>
              <time dateTime={date}>{formatPostDate(date, 'long')}</time>
              {readingTime && <span className={styles.readingTime}>{readingTime}</span>}
            </span>
          </span>
          <CopyLinkButton />
        </div>
      }
    />
  );
}
