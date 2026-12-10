import { JsonLd, PageTransition } from '@/components';
import { MarkdownContent } from '@/features/markdown';
import {
  Comments,
  PostHeader,
  PostNavigation,
  ReadingProgress,
  TableOfContents,
} from '@/features/posts';
import type { Heading } from '@/types/heading';
import type { Post } from '@/types/post';
import styles from './post-view.module.css';

interface PostViewProps {
  post: Post;
  headings: Heading[];
  older?: Post;
  newer?: Post;
  jsonLd: Record<string, unknown>;
}

export function PostView({ post, headings, older, newer, jsonLd }: PostViewProps) {
  return (
    <>
      <ReadingProgress />
      <PageTransition>
        <div className={styles.page}>
          <JsonLd data={jsonLd} />
          <PostHeader
            title={post.title}
            date={post.date}
            excerpt={post.excerpt}
            tags={post.tags}
            readingTime={post.readingTime}
          />
          <div className={styles.body}>
            <TableOfContents headings={headings} />
            <article className={styles.article} aria-labelledby="post-title">
              <div className={styles.markdownContent}>
                <MarkdownContent content={post.content!} />
              </div>
            </article>
          </div>
          <PostNavigation previous={older} next={newer} />
          <section aria-labelledby="discussion-title" className={styles.discussion}>
            <h2 id="discussion-title" className={styles.discussionLabel}>
              Discussion
            </h2>
            <Comments />
          </section>
        </div>
      </PageTransition>
    </>
  );
}
