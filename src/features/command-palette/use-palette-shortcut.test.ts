import { renderHook } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { shortcutKeys } from './palette-shortcut';
import { usePaletteShortcut } from './use-palette-shortcut';

describe('usePaletteShortcut', () => {
  it.each([
    ['MacIntel', true],
    ['Win32', false],
  ])('gives the %s shortcut', (platform, apple) => {
    vi.stubGlobal('navigator', { platform });

    const { result } = renderHook(() => usePaletteShortcut());

    expect(result.current).toEqual({ apple, ...shortcutKeys(apple) });
  });
});
