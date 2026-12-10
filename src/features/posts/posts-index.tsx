'use client';

import type { Post } from '@/types/post';
import { Search } from '@/lib/lucide-react';
import { useState } from 'react';
import { groupPostsByYear } from './group-posts-by-year';
import { PostRow } from './post-row';
import styles from './posts-index.module.css';

export const FILTER_LABEL = 'Filter posts by title';
export const FILTER_PLACEHOLDER = 'Filter posts, e.g. agents, React, testing';
export const EMPTY_MESSAGE = 'No post matches that. Try "agents" or "React".';

const postCount = (count: number) => `${count} ${count === 1 ? 'post' : 'posts'}`;

interface PostsIndexProps {
  posts: Post[];
}

export function PostsIndex({ posts }: Readonly<PostsIndexProps>) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const hits = posts.filter((post) => post.title.toLowerCase().includes(needle));

  return (
    <>
      <div className={styles.bar}>
        <label className={styles.field}>
          <Search className={styles.icon} aria-hidden="true" />
          <span className="sr-only">{FILTER_LABEL}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={FILTER_PLACEHOLDER}
            className={styles.input}
          />
          <kbd className={styles.kbd} aria-hidden="true">
            ⌘K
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
