import { render, screen, within } from '@/lib/testing-library';
import { siteConfig } from '@/config/site';
import { useTheme } from '@/lib/next-themes';
import { usePathname } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Header, NAV_LINKS } from './header';

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

beforeEach(() => {
  vi.mocked(useTheme).mockReturnValue({
    theme: 'light',
    setTheme: vi.fn(),
    themes: [],
  });
});

function renderAt(pathname: string) {
  vi.mocked(usePathname).mockReturnValue(pathname);
  render(<Header posts={[]} skills={[]} />);
}

function mainNav() {
  return within(screen.getByRole('navigation', { name: 'Main navigation' }));
}

describe('Header', () => {
  it('links the logo and wordmark home', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'helderberto' })).toHaveAttribute('href', '/');
  });

  it('links the logo and nav to the main site from the resume subdomain', () => {
    vi.stubGlobal('location', new URL('https://resume.helderberto.com/'));
    renderAt('/');

    expect(screen.getByRole('link', { name: 'helderberto' })).toHaveAttribute(
      'href',
      `${siteConfig.url}/`,
    );
    expect(
      mainNav()
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(NAV_LINKS.map(({ href }) => `${siteConfig.url}${href}`));
  });

  it('links only to routes that exist', () => {
    renderAt('/');
    const links = mainNav().getAllByRole('link');

    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      NAV_LINKS.map(({ href }) => href),
    );
  });

  it.each(NAV_LINKS)('marks $label as the current page on $href', ({ href, label }) => {
    renderAt(href);
    const current = mainNav()
      .getAllByRole('link')
      .filter((link) => link.hasAttribute('aria-current'));

    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAccessibleName(label);
    expect(current[0]).toHaveAttribute('aria-current', 'page');
  });

  it('marks nothing current on a post page', () => {
    renderAt('/posts/hello');
    expect(
      mainNav()
        .getAllByRole('link')
        .filter((link) => link.hasAttribute('aria-current')),
    ).toHaveLength(0);
  });

  it('links the resume', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      siteConfig.resumeUrl,
    );
  });

  it('offers the command palette and the appearance control', () => {
    renderAt('/');
    expect(screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ })).toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Appearance' })).toBeInTheDocument();
  });

  it('offers the mobile menu button', () => {
    renderAt('/');
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  });
});
