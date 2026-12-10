import { OPEN_COMMAND_PALETTE_EVENT } from '@/features/command-palette';
import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { FooterSearchButton } from './footer-search-button';

describe('FooterSearchButton', () => {
  it('announces the shortcut', () => {
    render(<FooterSearchButton />);

    expect(screen.getByRole('button', { name: /search everything/i })).toHaveAttribute(
      'aria-keyshortcuts',
      'Meta+K Control+K',
    );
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
