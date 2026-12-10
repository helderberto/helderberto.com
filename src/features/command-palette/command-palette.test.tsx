import { act, screen, waitFor, type UserEvent } from '@/lib/testing-library';
import { NAV_LINKS } from '@/components/nav-links';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandPalette } from './command-palette';
import { PALETTE_GROUPS, RECENT_POSTS_COUNT } from './palette-items';

const PAGES_COUNT = NAV_LINKS.length + 2;
const ACTIONS_COUNT = 3;
import { OPEN_COMMAND_PALETTE_EVENT } from './open-command-palette';
import {
  findPalette,
  openPalette,
  optionLabels,
  posts,
  renderPalette,
  skills,
  selectedOption,
} from './command-palette.test-utils';

const push = vi.hoisted(() => vi.fn());
const setTheme = vi.hoisted(() => vi.fn());

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }), usePathname: () => '/' }));
vi.mock('next-themes', () => ({
  useTheme: () => ({ setTheme, themes: [] }),
}));

const FIRST_POST = posts[0]?.title ?? '';
const OPTION_COUNT = RECENT_POSTS_COUNT + PAGES_COUNT + ACTIONS_COUNT;

beforeEach(() => {
  push.mockReset();
  setTheme.mockReset();
});

describe('CommandPalette', () => {
  describe('rendering', () => {
    it('shows the Ctrl shortcut off Apple platforms', () => {
      vi.stubGlobal('navigator', { platform: 'Win32' });
      renderPalette();
      expect(screen.getByText('Ctrl K')).toBeInTheDocument();
    });

    it('shows the ⌘ shortcut on Apple platforms', () => {
      vi.stubGlobal('navigator', { platform: 'MacIntel' });
      renderPalette();
      expect(screen.getByText('⌘ K')).toBeInTheDocument();
    });

    it('renders ⌘ on the server before the platform is known', () => {
      vi.stubGlobal('navigator', { platform: 'Win32' });
      const server = document.createElement('div');
      server.innerHTML = renderToString(<CommandPalette posts={posts} skills={skills} />);
      expect(server).toHaveTextContent('⌘ K');
    });

    it('names the trigger by its visible text', () => {
      renderPalette();
      const trigger = screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ });
      expect(trigger).not.toHaveAttribute('aria-label');
      expect(trigger).toHaveAccessibleName(trigger.textContent ?? '');
    });

    it('mounts the dialog closed once the page is idle, so the first open is instant', async () => {
      renderPalette();
      expect(screen.queryByRole('dialog', { hidden: true })).not.toBeInTheDocument();

      const dialog = await screen.findByRole('dialog', { hidden: true });
      expect(dialog).not.toHaveAttribute('open');
    });

    it('shows group headings and the five latest posts', async () => {
      await openPalette();
      expect(screen.getAllByRole('group')).toHaveLength(3);
      expect(screen.getByRole('group', { name: PALETTE_GROUPS.recentPosts })).toBeInTheDocument();
      expect(screen.getByRole('group', { name: PALETTE_GROUPS.pages })).toBeInTheDocument();
      expect(screen.getByRole('group', { name: PALETTE_GROUPS.actions })).toBeInTheDocument();
      expect(optionLabels()).toHaveLength(OPTION_COUNT);
    });
  });

  describe('opening and closing', () => {
    it('opens from the trigger button on the first option', async () => {
      const { dialog } = await openPalette();
      expect(dialog).toHaveAttribute('open');
      expect(selectedOption()).toHaveTextContent(FIRST_POST);
    });

    it.each([
      ['MacIntel', '{Meta>}k{/Meta}'],
      ['Win32', '{Control>}K{/Control}'],
    ])('toggles on %s with %s', async (platform, shortcut) => {
      vi.stubGlobal('navigator', { platform });
      const { user } = renderPalette();
      await user.keyboard(shortcut);
      const { dialog } = await findPalette();
      await waitFor(() => expect(dialog).toHaveAttribute('open'));
      await user.keyboard(shortcut);
      expect(dialog).not.toHaveAttribute('open');
    });

    it('returns focus to the trigger on close', async () => {
      const { dialog } = await openPalette();
      act(() => dialog.close());
      expect(screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ })).toHaveFocus();
    });

    it('returns focus to the element focused before the shortcut', async () => {
      vi.stubGlobal('navigator', { platform: 'MacIntel' });
      const { user } = renderPalette();
      const trigger = screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ });
      trigger.focus();
      await user.keyboard('{Meta>}k{/Meta}');
      const { dialog } = await findPalette();
      await waitFor(() => expect(dialog).toHaveAttribute('open'));
      await user.keyboard('{Meta>}k{/Meta}');
      expect(dialog).not.toHaveAttribute('open');
      expect(trigger).toHaveFocus();
    });

    it.each([
      ['MacIntel', '{Control>}k{/Control}'],
      ['Win32', '{Meta>}k{/Meta}'],
      ['MacIntel', '{Meta>}{Shift>}k{/Shift}{/Meta}'],
      ['Win32', '{Control>}{Alt>}k{/Alt}{/Control}'],
    ])('ignores the wrong shortcut on %s: %s', async (platform, shortcut) => {
      vi.stubGlobal('navigator', { platform });
      const { user } = renderPalette();
      await user.keyboard(shortcut);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('leaves the browser default alone for keys it does not handle', () => {
      vi.stubGlobal('navigator', { platform: 'MacIntel' });
      renderPalette();
      const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, cancelable: true });
      act(() => {
        window.dispatchEvent(event);
      });
      expect(event.defaultPrevented).toBe(false);
    });

    it('ignores the shortcut while composing', () => {
      vi.stubGlobal('navigator', { platform: 'MacIntel' });
      renderPalette();
      const event = new KeyboardEvent('keydown', {
        key: 'k',
        metaKey: true,
        isComposing: true,
        cancelable: true,
      });
      act(() => {
        window.dispatchEvent(event);
      });
      expect(event.defaultPrevented).toBe(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('announces the shortcut of the platform on the trigger', () => {
      vi.stubGlobal('navigator', { platform: 'Win32' });
      renderPalette();
      expect(screen.getByRole('button', { name: /^Search/ })).toHaveAttribute(
        'aria-keyshortcuts',
        'Control+K',
      );
    });

    it('ignores k without a modifier', async () => {
      const { user } = renderPalette();
      await user.keyboard('k');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('opens from the exported open event, once, even before it has loaded', async () => {
      renderPalette();
      act(() => {
        window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
        window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
      });
      const { dialog } = await findPalette();
      await waitFor(() => expect(dialog).toHaveAttribute('open'));
    });

    it('reopens after the browser closes it on Escape', async () => {
      vi.stubGlobal('navigator', { platform: 'MacIntel' });
      const { user, dialog } = await openPalette();
      act(() => dialog.close());
      await user.keyboard('{Meta>}k{/Meta}');
      expect(dialog).toHaveAttribute('open');
    });

    it('closes on a backdrop click but not on a content click', async () => {
      const { user, dialog, input } = await openPalette();
      await user.click(input);
      expect(dialog).toHaveAttribute('open');
      await user.click(dialog);
      expect(dialog).not.toHaveAttribute('open');
    });

    it.each([
      ['the shortcut', (user: UserEvent) => user.keyboard('{Control>}k{/Control}')],
      [
        'the trigger button',
        (user: UserEvent) =>
          user.click(screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ })),
      ],
    ])('resets search and selection when reopened via %s', async (_, reopen) => {
      const { user, input, dialog } = await openPalette();
      await user.type(input, 'o');
      await user.keyboard('{ArrowDown}');
      act(() => dialog.close());
      await reopen(user);
      expect(input).toHaveValue('');
      expect(optionLabels()).toHaveLength(OPTION_COUNT);
      expect(selectedOption()).toHaveTextContent(FIRST_POST);
    });
  });
});
