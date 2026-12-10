import { getAllPosts } from '@/features/posts';
import { PostsView } from '@/views/posts-view';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Posts',
  description: 'Coding agents, testing, reviews, React, and the tooling around them.',
  alternates: {
    canonical: '/posts',
  },
};

export default async function PostsPage() {
  return <PostsView posts={await getAllPosts()} />;
}
