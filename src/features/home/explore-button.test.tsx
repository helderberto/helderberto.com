import { OPEN_COMMAND_PALETTE_EVENT, shortcutKeys } from '@/features/command-palette';
import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { ExploreButton } from './explore-button';

describe('ExploreButton', () => {
  it.each([
    ['MacIntel', true],
    ['Win32', false],
  ])('announces the %s shortcut', (platform, apple) => {
    vi.stubGlobal('navigator', { platform });
    render(<ExploreButton />);

    const button = screen.getByRole('button', { name: /explore everything/i });
    expect(button).toHaveAttribute('aria-keyshortcuts', shortcutKeys(apple).aria);
  });

  it('shows the Cmd K hint on Apple devices', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    render(<ExploreButton />);

    expect(screen.getByText('⌘ K')).toBeInTheDocument();
  });

  it('shows the Ctrl K hint elsewhere', () => {
    vi.stubGlobal('navigator', { platform: 'Win32' });
    render(<ExploreButton />);

    expect(screen.getByText('Ctrl K')).toBeInTheDocument();
  });

  it('asks the command palette to open on click', async () => {
    const onOpen = vi.fn();
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    const user = userEvent.setup();
    render(<ExploreButton />);

    await user.click(screen.getByRole('button', { name: /explore everything/i }));

    expect(onOpen).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
  });
});
