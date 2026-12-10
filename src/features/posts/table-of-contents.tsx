'use client';

import { useMediaQuery } from '@/hooks/use-media-query';
import type { Heading } from '@/types/heading';
import { useRef } from 'react';
import styles from './table-of-contents.module.css';
import { useActiveHeading } from './use-active-heading';
import { useTocMarker } from './use-toc-marker';

const MIN_HEADINGS = 4;

export const TOC_LABEL = 'On this page';
export const WIDE_QUERY = '(min-width: 64rem)';

interface TableOfContentsProps {
  headings: Heading[];
}

export function TableOfContents({ headings }: Readonly<TableOfContentsProps>) {
  const active = useActiveHeading(headings.map(({ id }) => id));
  const navRef = useTocMarker(active);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const wide = useMediaQuery(WIDE_QUERY);

  if (headings.length < MIN_HEADINGS) {
    return null;
  }

  // On narrow screens the list is a disclosure; after a jump it folds away again.
  const closeOnNarrow = () => {
    if (!wide && detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <nav ref={navRef} aria-label={TOC_LABEL} className={styles.toc}>
      <details ref={detailsRef} open={wide} className={styles.disclosure}>
        <summary
          className={styles.label}
          tabIndex={wide ? -1 : undefined}
          onClick={wide ? (event) => event.preventDefault() : undefined}
        >
          {TOC_LABEL}
        </summary>
        <div className={styles.track}>
          <span className={styles.marker} aria-hidden="true" />
          <ol className={styles.list}>
            {headings.map(({ id, text }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={styles.link}
                  aria-current={id === active ? 'location' : undefined}
                  onClick={closeOnNarrow}
                >
                  {text}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </nav>
  );
}
