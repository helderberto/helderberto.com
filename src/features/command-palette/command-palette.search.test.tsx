import { NAV_LINKS } from '@/components/nav-links';
import { screen } from '@/lib/testing-library';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_LABELS } from '@/features/theme';
import { openPalette, posts, selectedOption } from './command-palette.test-utils';
import { RECENT_POSTS_COUNT } from './palette-items';

const FIRST_POST = posts[0]?.title ?? '';
const ALL_ITEMS = RECENT_POSTS_COUNT + NAV_LINKS.length + 2 + 3;

const push = vi.hoisted(() => vi.fn());
const setTheme = vi.hoisted(() => vi.fn());

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }), usePathname: () => '/' }));
vi.mock('next-themes', () => ({
  useTheme: () => ({ setTheme, themes: [] }),
}));

beforeEach(() => {
  push.mockReset();
  setTheme.mockReset();
});

describe('CommandPalette search and selection', () => {
  describe('searching', () => {
    it('shows an empty message when nothing matches', async () => {
      const { user, input } = await openPalette();
      await user.type(input, 'zzz');
      expect(screen.queryAllByRole('option')).toHaveLength(0);
      expect(screen.getByText('No results for "zzz"')).toBeInTheDocument();
      expect(input).not.toHaveAttribute('aria-activedescendant');
      await user.keyboard('{ArrowDown}{Enter}');
      expect(push).not.toHaveBeenCalled();
    });

    it('finds a skill by name', async () => {
      const { user, input } = await openPalette();
      await user.type(input, 'grill');
      expect(screen.getByRole('option', { name: '/hb:grill' })).toBeInTheDocument();
    });

    it('resets the active option when the query changes', async () => {
      const { user, input } = await openPalette();
      await user.keyboard('{ArrowDown}');
      await user.type(input, 'o');
      expect(selectedOption()).toHaveTextContent(FIRST_POST);
    });
  });

  describe('keyboard navigation', () => {
    it('moves down and wraps to the first option', async () => {
      const { user, input } = await openPalette();
      await user.keyboard('{ArrowDown}');
      expect(selectedOption()).toHaveTextContent(posts[1]?.title ?? '');
      expect(input).toHaveAttribute('aria-activedescendant', `post-${posts[1]?.slug}`);
      await user.keyboard(`{ArrowDown>${ALL_ITEMS - 1}/}`);
      expect(selectedOption()).toHaveTextContent(FIRST_POST);
    });

    it('moves up and wraps to the last option', async () => {
      const { user } = await openPalette();
      await user.keyboard('{ArrowUp}');
      expect(selectedOption()).toHaveTextContent('Open GitHub');
    });

    it('scrolls the active option into view', async () => {
      const scrollIntoView = vi.spyOn(Element.prototype, 'scrollIntoView');
      const { user } = await openPalette();
      await user.keyboard('{ArrowDown}');
      expect(scrollIntoView.mock.contexts.at(-1)).toHaveTextContent(posts[1]?.title ?? '');
    });

    it('runs the active option on Enter and closes', async () => {
      const { user, dialog } = await openPalette();
      await user.keyboard(`{ArrowDown>${RECENT_POSTS_COUNT}/}{Enter}`);
      expect(push).toHaveBeenCalledWith('/');
      expect(dialog).not.toHaveAttribute('open');
    });

    it('activates the option under the mouse', async () => {
      const { user } = await openPalette();
      await user.hover(screen.getByRole('option', { name: 'Open GitHub' }));
      expect(selectedOption()).toHaveTextContent('Open GitHub');
    });
  });

  describe('selecting', () => {
    it('runs the clicked option and closes', async () => {
      const { user, dialog } = await openPalette();
      await user.click(screen.getByRole('option', { name: /Post 3/ }));
      expect(push).toHaveBeenCalledWith('/posts/post-3');
      expect(dialog).not.toHaveAttribute('open');
    });

    it('opens a skill on the skills page', async () => {
      const { user, input, dialog } = await openPalette();
      await user.type(input, 'grill');
      await user.click(screen.getByRole('option', { name: '/hb:grill' }));
      expect(push).toHaveBeenCalledWith('/skills#flow-tab-grill');
      expect(dialog).not.toHaveAttribute('open');
    });

    it('switches to the next theme from the list', async () => {
      const { user, dialog } = await openPalette();
      await user.click(
        screen.getByRole('option', { name: `Switch theme to ${THEME_LABELS.light}` }),
      );
      expect(setTheme).toHaveBeenCalledWith('light');
      expect(dialog).not.toHaveAttribute('open');
    });
  });
});
