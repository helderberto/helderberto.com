import { render, screen } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { SiteLink } from './site-link';

describe('SiteLink', () => {
  it('keeps the link relative on the main site', () => {
    render(<SiteLink href="/posts">Posts</SiteLink>);

    expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute('href', '/posts');
  });

  it('links to the main site from the resume subdomain', () => {
    vi.stubGlobal('location', new URL('https://resume.helderberto.com/'));

    render(<SiteLink href="/posts">Posts</SiteLink>);

    expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute(
      'href',
      'https://helderberto.com/posts',
    );
  });

  it('passes other props to the link', () => {
    render(
      <SiteLink href="/" aria-current="page">
        Home
      </SiteLink>,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });
});
