import { render, screen, within } from '@/lib/testing-library';
import { siteConfig } from '@/config/site';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { Footer, FOOTER_NOW } from './footer';
import { NAV_LINKS } from './header';

describe('Footer', () => {
  it('is the page footer landmark', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('links the wordmark home', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'helderberto' })).toHaveAttribute('href', '/');
  });

  it('links the wordmark and Site nav to the main site from the resume subdomain', () => {
    vi.stubGlobal('location', new URL('https://resume.helderberto.com/'));
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'helderberto' })).toHaveAttribute(
      'href',
      `${siteConfig.url}/`,
    );
    const site = within(screen.getByRole('navigation', { name: 'Site' }));
    for (const { href, label } of NAV_LINKS) {
      expect(site.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        `${siteConfig.url}${href}`,
      );
    }
  });

  it('says what is going on now', () => {
    render(<Footer />);
    expect(screen.getByText(FOOTER_NOW)).toBeInTheDocument();
  });

  it('hides the corner marks and top edge from assistive tech', () => {
    render(<Footer />);
    const decorations = screen.getByRole('contentinfo').querySelectorAll('[aria-hidden="true"]');
    const plusMarks = Array.from(decorations).filter((node) => node.textContent === '+');
    expect(plusMarks).toHaveLength(2);
    expect(decorations.length).toBeGreaterThanOrEqual(6);
  });

  it('fills the logo hollow node with the surface behind it', () => {
    const css = readFileSync(join(__dirname, 'footer.module.css'), 'utf8');
    expect(css).toContain('--logo-hollow: var(--surface)');
  });

  it('lists the header links and the resume in the Site nav', () => {
    render(<Footer />);
    const site = within(screen.getByRole('navigation', { name: 'Site' }));
    for (const { href, label } of NAV_LINKS) {
      expect(site.getByRole('link', { name: label })).toHaveAttribute('href', href);
    }
    expect(site.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      siteConfig.resumeUrl,
    );
  });

  it('opens social profiles in a new tab under Elsewhere', () => {
    render(<Footer />);
    const elsewhere = within(screen.getByRole('navigation', { name: 'Elsewhere' }));
    expect(elsewhere.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      siteConfig.social.github,
    );
    expect(elsewhere.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
    expect(elsewhere.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      siteConfig.social.linkedin,
    );
    expect(elsewhere.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('target', '_blank');
    expect(elsewhere.getByRole('link', { name: 'RSS' })).toHaveAttribute('href', '/feed.xml');
  });

  it('offers the search button', () => {
    render(<Footer />);
    expect(screen.getByRole('button', { name: /search everything/i })).toBeInTheDocument();
  });

  it('links the email address', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: siteConfig.author.email })).toHaveAttribute(
      'href',
      `mailto:${siteConfig.author.email}`,
    );
  });
});
