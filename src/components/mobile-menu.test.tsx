import { siteConfig } from '@/config/site';
import { act, render, screen, userEvent, within } from '@/lib/testing-library';
import { useTheme } from '@/lib/next-themes';
import { usePathname } from 'next/navigation';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DESKTOP_QUERY, MENU_ID, MobileMenu } from './mobile-menu';
import { NAV_LINKS } from './nav-links';

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));
vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

type MediaListener = (event: { matches: boolean }) => void;

function stubDesktopQuery() {
  const listeners: MediaListener[] = [];
  const queries: string[] = [];
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => {
      queries.push(query);
      return {
        matches: false,
        addEventListener: (_type: string, listener: MediaListener) => listeners.push(listener),
        removeEventListener: (_type: string, listener: MediaListener) =>
          listeners.splice(listeners.indexOf(listener), 1),
      };
    }),
  );
  return { listeners, queries };
}

beforeEach(() => {
  stubDesktopQuery();
  vi.mocked(usePathname).mockReturnValue('/posts');
  vi.mocked(useTheme).mockReturnValue({ theme: 'system', setTheme: vi.fn(), themes: [] });
});

const menuButton = () => screen.getByRole('button', { name: 'Menu' });
const sheet = () => screen.getByRole('navigation', { name: 'Main navigation' });

describe('MobileMenu', () => {
  describe('rendering', () => {
    it('starts closed with the button wired to the sheet', () => {
      render(<MobileMenu />);

      expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
      expect(menuButton()).toHaveAttribute('aria-controls', MENU_ID);
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });

    it('opens a sheet with the pages, resume, appearance and email', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);

      await user.click(menuButton());

      expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
      expect(sheet()).toHaveAttribute('id', MENU_ID);
      const links = within(sheet()).getAllByRole('link');
      NAV_LINKS.forEach(({ label }, index) => {
        expect(links[index]).toHaveAccessibleName(label);
      });
      expect(within(sheet()).getByRole('link', { name: 'Resume' })).toHaveAttribute(
        'href',
        siteConfig.resumeUrl,
      );
      expect(within(sheet()).getByRole('radiogroup', { name: 'Appearance' })).toBeInTheDocument();
      ['System', 'Light', 'Dark'].forEach((label) => {
        expect(within(sheet()).getByRole('radio', { name: label })).toBeInTheDocument();
      });
      expect(within(sheet()).getByRole('link', { name: siteConfig.author.email })).toHaveAttribute(
        'href',
        `mailto:${siteConfig.author.email}`,
      );
    });

    it('marks the current page', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);

      await user.click(menuButton());

      const current = within(sheet())
        .getAllByRole('link')
        .filter((link) => link.hasAttribute('aria-current'));
      expect(current).toHaveLength(1);
      expect(current[0]).toHaveAccessibleName('Posts');
    });

    it('moves focus to the first link on open', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);

      await user.click(menuButton());

      expect(within(sheet()).getByRole('link', { name: 'Posts' })).toHaveFocus();
    });

    it('links the pages to the main site from the resume subdomain', async () => {
      vi.stubGlobal('location', new URL('https://resume.helderberto.com/'));
      const user = userEvent.setup();
      render(<MobileMenu />);

      await user.click(menuButton());

      NAV_LINKS.forEach(({ href, label }) => {
        expect(within(sheet()).getByRole('link', { name: label })).toHaveAttribute(
          'href',
          `${siteConfig.url}${href}`,
        );
      });
    });
  });

  describe('closing', () => {
    it('closes on Escape and returns focus to the button', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());

      await user.keyboard('{Escape}');

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
      expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
      expect(menuButton()).toHaveFocus();
    });

    it('closes when a link is clicked', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());

      await user.click(within(sheet()).getByRole('link', { name: 'Skills' }));

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
      expect(menuButton()).toHaveFocus();
    });

    it('closes when the scrim is tapped', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());

      await user.click(screen.getByRole('button', { name: 'Close menu' }));

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
      expect(menuButton()).toHaveFocus();
    });

    it('closes when the route changes', async () => {
      const user = userEvent.setup();
      const { rerender } = render(<MobileMenu />);
      await user.click(menuButton());

      vi.mocked(usePathname).mockReturnValue('/about');
      rerender(<MobileMenu />);

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });

    it('toggles shut when the button is pressed again', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());

      await user.click(menuButton());

      expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('crossing to the desktop layout', () => {
    it('closes when the viewport reaches 40rem and releases focus from the hidden sheet', async () => {
      const { listeners, queries } = stubDesktopQuery();
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());
      expect(queries).toContain(DESKTOP_QUERY);

      act(() => listeners.forEach((listener) => listener({ matches: true })));

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
      expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
      expect(document.body).toHaveFocus();
    });

    it('stays open when the viewport shrinks below 40rem', async () => {
      const { listeners } = stubDesktopQuery();
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());

      act(() => listeners.forEach((listener) => listener({ matches: false })));

      expect(sheet()).toBeInTheDocument();
    });

    it('stops listening once closed', async () => {
      const { listeners } = stubDesktopQuery();
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());
      await user.click(menuButton());

      expect(listeners).toHaveLength(0);
    });
  });

  describe('focus trap', () => {
    it('wraps Tab from the last control to the menu button', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());
      within(sheet()).getByRole('link', { name: siteConfig.author.email }).focus();

      await user.tab();

      expect(menuButton()).toHaveFocus();
    });

    it('wraps Shift+Tab from the menu button to the last control', async () => {
      const user = userEvent.setup();
      render(<MobileMenu />);
      await user.click(menuButton());
      menuButton().focus();

      await user.tab({ shift: true });

      expect(within(sheet()).getByRole('link', { name: siteConfig.author.email })).toHaveFocus();
    });
  });

  describe('styles', () => {
    const css = readFileSync(join(__dirname, 'mobile-menu.module.css'), 'utf8');

    it('slides down 0.5rem over the fast duration', () => {
      expect(css).toMatch(/translateY\(-0\.5rem\)/);
      expect(css).toMatch(/animation:[^;]*var\(--duration-fast\)[^;]*var\(--ease-out\)/);
    });

    it('drops the motion under prefers-reduced-motion', () => {
      expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*{[^}]*animation: none/);
    });

    it('is hidden from 40rem up', () => {
      expect(css).toMatch(/@media \(min-width: 40rem\)\s*{[^}]*display: none/);
    });
  });
});
