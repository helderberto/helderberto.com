import { siteConfig } from '@/config/site';
import { aboutHeadline, aboutLede, releases } from '@/features/about';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { AboutView } from './about-view';

const facts = [
  { value: '15+', label: 'years building for the web' },
  { value: '36', label: 'posts since 2019' },
];

function renderView(body = 'Body **text**') {
  return render(<AboutView body={body} facts={facts} releases={releases} />);
}

describe('AboutView', () => {
  it('renders the headline as the page title with its lede', () => {
    renderView();

    expect(screen.getByRole('heading', { level: 1, name: aboutHeadline })).toBeInTheDocument();
    expect(screen.getByText(aboutLede)).toBeInTheDocument();
  });

  it('renders the facts', () => {
    renderView();

    const list = screen.getByRole('list', { name: 'Facts' });
    expect(list).toHaveTextContent('36posts since 2019');
  });

  it('renders the changelog from the releases', () => {
    renderView();

    expect(screen.getAllByRole('heading', { level: 3, name: /^v\d\.0\.0 / })).toHaveLength(
      releases.length,
    );
  });

  it('renders the about.md body as the longer version, headings below the section', () => {
    renderView('Intro **text**\n\n## At work\n\nMore');

    expect(screen.getByRole('heading', { level: 2, name: 'The longer version' })).toBeVisible();
    expect(screen.getByRole('heading', { level: 3, name: 'At work' })).toBeInTheDocument();
    expect(screen.getByText('text')).toBeInTheDocument();
  });

  it('shows the author photo as a high-priority WebP', () => {
    renderView();

    const photo = screen.getByRole('img', { name: /Helder Burato Berto smiling/ });
    expect(photo.getAttribute('src')).toContain('about-photo.webp');
    expect(photo).toHaveAttribute('fetchpriority', 'high');
    expect(photo).toHaveAttribute('loading', 'eager');
  });

  it('links to the email and the resume in the contact section', () => {
    renderView();

    expect(screen.getByRole('heading', { level: 2, name: "Let's build something." })).toBeVisible();
    expect(screen.getByRole('link', { name: siteConfig.author.email })).toHaveAttribute(
      'href',
      `mailto:${siteConfig.author.email}`,
    );
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      siteConfig.resumeUrl,
    );
  });
});
