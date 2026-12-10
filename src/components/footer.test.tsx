import { render, screen } from '@/lib/testing-library';
import { siteConfig } from '@/config/site';
import { describe, expect, it } from 'vitest';
import { Footer, FOOTER_NOW } from './footer';

describe('Footer', () => {
  it('says what is going on now', () => {
    render(<Footer />);
    expect(screen.getByText(FOOTER_NOW)).toBeInTheDocument();
  });

  it('shows the large wordmark as decoration', () => {
    render(<Footer />);
    expect(screen.getByText('helderberto')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is the page footer landmark', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('opens social profiles in a new tab', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      siteConfig.social.github,
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      siteConfig.social.linkedin,
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('target', '_blank');
  });

  it('links the feed and the email address', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'RSS' })).toHaveAttribute('href', '/feed.xml');
    expect(screen.getByRole('link', { name: siteConfig.author.email })).toHaveAttribute(
      'href',
      `mailto:${siteConfig.author.email}`,
    );
  });
});
