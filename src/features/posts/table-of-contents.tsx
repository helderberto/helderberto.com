'use client';

import type { Heading } from '@/types/heading';
import styles from './table-of-contents.module.css';
import { useActiveHeading } from './use-active-heading';
import { useTocMarker } from './use-toc-marker';

const MIN_HEADINGS = 4;

interface TableOfContentsProps {
  headings: Heading[];
}

export function TableOfContents({ headings }: Readonly<TableOfContentsProps>) {
  const active = useActiveHeading(headings.map(({ id }) => id));
  const navRef = useTocMarker(active);

  if (headings.length < MIN_HEADINGS) {
    return null;
  }

  return (
    <nav ref={navRef} aria-label="On this page" className={styles.toc}>
      <span className={styles.label} aria-hidden="true">
        On this page
      </span>
      <div className={styles.track}>
        <span className={styles.marker} aria-hidden="true" />
      <ol className={styles.list}>
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={styles.link}
              aria-current={id === active ? 'location' : undefined}
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
      </div>
    </nav>
  );
}
