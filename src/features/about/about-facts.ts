import type { Post } from '@/types/post';

export interface AboutFact {
  value: string;
  label: string;
}

export function getAboutFacts(posts: Pick<Post, 'date'>[]): AboutFact[] {
  const years = posts.map((post) => new Date(post.date).getUTCFullYear());
  const postsLabel = years.length > 0 ? `posts since ${Math.min(...years)}` : 'posts';

  return [
    { value: '15+', label: 'years building for the web' },
    { value: String(posts.length), label: postsLabel },
    { value: '~20', label: 'engineers led in one chapter' },
    { value: '3', label: 'countries worked for, remotely' },
  ];
}
