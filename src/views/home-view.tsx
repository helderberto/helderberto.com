import { PageFrame, PageTransition } from '@/components';
import { CareerGraph, FeatureCells, FeaturedSandwright, Hero } from '@/features/home';
import { WritingList } from '@/features/posts';
import type { Post } from '@/types/post';

interface HomeViewProps {
  posts: Post[];
}

export function HomeView({ posts }: HomeViewProps) {
  return (
    <PageTransition>
      <PageFrame corners>
        <Hero latestPost={posts[0]} />
        <FeatureCells />
        <FeaturedSandwright />
        <CareerGraph />
        <WritingList posts={posts} />
      </PageFrame>
    </PageTransition>
  );
}
