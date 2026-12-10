import { describe, expect, it } from 'vitest';
import { isPaletteShortcut, shortcutKeys } from './palette-shortcut';

const press = (init: KeyboardEventInit) => new KeyboardEvent('keydown', { key: 'k', ...init });

describe('isPaletteShortcut', () => {
  it('accepts Meta+K on Apple platforms', () => {
    expect(isPaletteShortcut(press({ metaKey: true }), true)).toBe(true);
  });

  it('accepts Ctrl+K elsewhere', () => {
    expect(isPaletteShortcut(press({ ctrlKey: true }), false)).toBe(true);
  });

  it('accepts an uppercase K', () => {
    expect(isPaletteShortcut(press({ key: 'K', metaKey: true }), true)).toBe(true);
  });

  it('rejects Ctrl+K on Apple platforms', () => {
    expect(isPaletteShortcut(press({ ctrlKey: true }), true)).toBe(false);
  });

  it('rejects Meta+K elsewhere', () => {
    expect(isPaletteShortcut(press({ metaKey: true }), false)).toBe(false);
  });

  it.each([{ shiftKey: true }, { altKey: true }])('rejects with %o held', (extra) => {
    expect(isPaletteShortcut(press({ metaKey: true, ...extra }), true)).toBe(false);
  });

  it('rejects while composing', () => {
    expect(isPaletteShortcut(press({ metaKey: true, isComposing: true }), true)).toBe(false);
  });

  it('rejects other keys', () => {
    expect(isPaletteShortcut(press({ key: 'j', metaKey: true }), true)).toBe(false);
  });
});

describe('shortcutKeys', () => {
  it('describes the shortcut per platform', () => {
    expect(shortcutKeys(true)).toEqual({ hint: '⌘ K', aria: 'Meta+K' });
    expect(shortcutKeys(false)).toEqual({ hint: 'Ctrl K', aria: 'Control+K' });
  });
});
