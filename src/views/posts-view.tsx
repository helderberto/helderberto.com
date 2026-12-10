import type { Post } from '@/types/post';
import { PageFrame, PageHero, PageTransition } from '@/components';
import { FeaturedPost, PostsIndex } from '@/features/posts';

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
      <PageFrame>
        <PageHero
          eyebrow={`Writing · ${posts.length} posts since ${firstYear}`}
          title={POSTS_HEADING}
          lede={POSTS_LEDE}
          aside={latest && <FeaturedPost post={latest} />}
        />
        <PostsIndex posts={posts} />
      </PageFrame>
    </PageTransition>
  );
}
