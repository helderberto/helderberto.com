import { CAREER_TITLE, FEATURES, HERO_HEADLINE, SANDWRIGHT } from '@/features/home';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { HomeView } from './home-view';

const posts = [
  { slug: 'newer', title: 'Newer Post', date: '2024-02-01', excerpt: '' },
  { slug: 'hello', title: 'Hello World', date: '2024-01-01', excerpt: '' },
];

describe('HomeView', () => {
  it('leads with the headline', () => {
    render(<HomeView posts={[]} />);

    expect(screen.getByRole('heading', { level: 1, name: HERO_HEADLINE })).toBeInTheDocument();
  });

  it('shows the feature cells', () => {
    render(<HomeView posts={[]} />);

    for (const { title } of FEATURES) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    }
  });

  it('shows the career graph and featured sandwright', () => {
    render(<HomeView posts={[]} />);

    expect(screen.getByRole('heading', { level: 2, name: CAREER_TITLE })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: SANDWRIGHT.title })).toBeInTheDocument();
  });

  it('announces the newest post in the hero', () => {
    render(<HomeView posts={posts} />);

    expect(screen.getByRole('link', { name: /new post: newer post/i })).toHaveAttribute(
      'href',
      '/posts/newer',
    );
  });

  it('lists posts', () => {
    render(<HomeView posts={posts} />);

    expect(screen.getByRole('region', { name: 'Blog Posts' })).toHaveTextContent('Hello World');
  });
});
