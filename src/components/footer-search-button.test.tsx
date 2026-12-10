import { OPEN_COMMAND_PALETTE_EVENT, shortcutKeys } from '@/features/command-palette';
import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { FooterSearchButton } from './footer-search-button';

describe('FooterSearchButton', () => {
  it.each([
    ['MacIntel', true],
    ['Win32', false],
  ])('shows and announces the %s shortcut', (platform, apple) => {
    vi.stubGlobal('navigator', { platform });
    render(<FooterSearchButton />);

    const keys = shortcutKeys(apple);
    const button = screen.getByRole('button', { name: /search everything/i });
    expect(button).toHaveAttribute('aria-keyshortcuts', keys.aria);
    expect(button).toHaveTextContent(keys.hint);
  });

  it('asks the command palette to open on click', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    render(<FooterSearchButton />);

    await user.click(screen.getByRole('button', { name: /search everything/i }));

    expect(onOpen).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
  });
});
