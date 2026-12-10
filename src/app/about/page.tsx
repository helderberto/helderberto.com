import { getAboutContent, getAboutFacts, releases } from '@/features/about';
import { getAllPosts } from '@/features/posts';
import { AboutView } from '@/views/about-view';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Me',
  description: 'Learn more about me and my blog',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const { body } = getAboutContent();
  const posts = await getAllPosts();

  return <AboutView body={body} facts={getAboutFacts(posts)} releases={releases} />;
}
