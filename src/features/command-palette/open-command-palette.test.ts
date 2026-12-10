import { describe, expect, it, vi } from 'vitest';
import { OPEN_COMMAND_PALETTE_EVENT, openCommandPalette } from './open-command-palette';

describe('openCommandPalette', () => {
  it('announces the open request on window', () => {
    const listener = vi.fn();
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, listener);

    openCommandPalette();

    expect(listener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, listener);
  });
});
