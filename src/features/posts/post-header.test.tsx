import { siteConfig } from '@/config/site';
import { render, screen, within } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { PostHeader } from './post-header';

const base = { title: 'Hello', date: '2024-01-01' };

describe('PostHeader', () => {
  describe('rendering', () => {
    it('shows the title and the date in UTC', () => {
      vi.stubEnv('TZ', 'America/Sao_Paulo');
      render(<PostHeader {...base} />);

      expect(screen.getByRole('heading', { level: 1, name: 'Hello' })).toBeInTheDocument();
      expect(screen.getByText('January 1, 2024')).toHaveAttribute('datetime', '2024-01-01');
    });

    it('links back to the posts index in the breadcrumb', () => {
      render(<PostHeader {...base} />);

      const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
      expect(within(nav).getByRole('link', { name: /Writing/ })).toHaveAttribute('href', '/posts');
    });

    it('shows the author name next to the logo', () => {
      render(<PostHeader {...base} />);

      expect(screen.getByText(siteConfig.author.name)).toBeInTheDocument();
    });

    it('offers to copy the link', () => {
      render(<PostHeader {...base} />);

      expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument();
    });

    it('shows the excerpt as the lede', () => {
      render(<PostHeader {...base} excerpt="Why it matters" />);

      expect(screen.getByText('Why it matters')).toBeInTheDocument();
    });
  });

  describe('edge cases', () => {
    it('lists the tags when given', () => {
      render(<PostHeader {...base} tags={['agents', 'workflow']} />);

      const tags = within(screen.getByRole('list', { name: 'Tags' })).getAllByRole('listitem');
      expect(tags.map((tag) => tag.textContent)).toEqual(['agents', 'workflow']);
    });

    it('omits the tag list without tags', () => {
      render(<PostHeader {...base} tags={[]} />);

      expect(screen.queryByRole('list', { name: 'Tags' })).not.toBeInTheDocument();
    });

    it('shows the reading time when given', () => {
      render(<PostHeader {...base} readingTime="3 min read" />);

      expect(screen.getByText('3 min read')).toBeInTheDocument();
    });

    it('omits the reading time and excerpt when missing', () => {
      render(<PostHeader {...base} />);

      expect(screen.queryByText(/min read/)).not.toBeInTheDocument();
    });
  });
});
