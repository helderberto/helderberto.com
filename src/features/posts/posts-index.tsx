'use client';

import type { Post } from '@/types/post';
import { Search } from '@/lib/lucide-react';
import { useEffect, useRef, useState } from 'react';
import { groupPostsByYear } from './group-posts-by-year';
import { PostRow } from './post-row';
import styles from './posts-index.module.css';

export const FILTER_LABEL = 'Filter posts by title';
export const FILTER_PLACEHOLDER = 'Filter posts, e.g. agents, React, testing';
export const FILTER_SHORTCUT = '/';
export const EMPTY_MESSAGE = 'No post matches that. Try "agents" or "React".';

const isTextField = (element: Element | null) =>
  element instanceof HTMLElement &&
  (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName));

const postCount = (count: number) => `${count} ${count === 1 ? 'post' : 'posts'}`;

interface PostsIndexProps {
  posts: Post[];
}

export function PostsIndex({ posts }: Readonly<PostsIndexProps>) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const needle = query.trim().toLowerCase();
  const hits = posts.filter((post) => post.title.toLowerCase().includes(needle));

  useEffect(() => {
    const focusFilter = (event: KeyboardEvent) => {
      const modified = event.metaKey || event.ctrlKey || event.altKey;
      if (
        event.key !== FILTER_SHORTCUT ||
        modified ||
        event.isComposing ||
        isTextField(document.activeElement)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', focusFilter);
    return () => window.removeEventListener('keydown', focusFilter);
  }, []);

  return (
    <>
      <div className={styles.bar}>
        <label className={styles.field}>
          <Search className={styles.icon} aria-hidden="true" />
          <span className="sr-only">{FILTER_LABEL}</span>
          <input
            ref={inputRef}
            type="search"
            aria-keyshortcuts={FILTER_SHORTCUT}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={FILTER_PLACEHOLDER}
            className={styles.input}
          />
          <kbd className={styles.kbd} aria-hidden="true">
            {FILTER_SHORTCUT}
          </kbd>
        </label>
        <span role="status" className={styles.count}>
          {postCount(hits.length)}
        </span>
      </div>

      <div className={styles.results}>
        {hits.length === 0 && <p className={styles.empty}>{EMPTY_MESSAGE}</p>}
        {groupPostsByYear(hits).map(({ year, posts: yearPosts }) => (
          <section key={year} className={styles.year}>
            <div className={styles.yearHead}>
              <h2 className={styles.yearTitle}>{year}</h2>
              <span className={styles.yearCount}>{postCount(yearPosts.length)}</span>
            </div>
            <ol className={styles.list}>
              {yearPosts.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
