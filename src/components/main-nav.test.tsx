import { render, screen } from '@/lib/testing-library';
import { usePathname } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import { MainNav } from './main-nav';

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));

const links = [
  { href: '/posts', label: 'Posts' },
  { href: '/about', label: 'About' },
];

describe('MainNav', () => {
  it('links every entry in the main navigation', () => {
    vi.mocked(usePathname).mockReturnValue('/');
    render(<MainNav links={links} />);

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute('href', '/posts');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  });

  it('marks only the current page', () => {
    vi.mocked(usePathname).mockReturnValue('/about');
    render(<MainNav links={links} />);

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Posts' })).not.toHaveAttribute('aria-current');
  });
});
