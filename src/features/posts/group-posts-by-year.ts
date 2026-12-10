import type { Post } from '@/types/post';

export interface PostYearGroup {
  year: string;
  posts: Post[];
}

/** Groups posts by UTC year, newest year first. Posts keep their input order. */
export function groupPostsByYear(posts: Post[]): PostYearGroup[] {
  const groups = new Map<string, Post[]>();

  for (const post of posts) {
    const year = String(new Date(post.date).getUTCFullYear());
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }

  return [...groups]
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}
