import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME, THEME_LABELS, THEME_OPTIONS, isThemeOption } from './theme-options';

describe('theme options', () => {
  it('lists System, Light and Dark in that order', () => {
    expect(THEME_OPTIONS).toEqual(['system', 'light', 'dark']);
  });

  it('defaults to system', () => {
    expect(DEFAULT_THEME).toBe('system');
  });

  it.each(THEME_OPTIONS)('accepts %s', (option) => {
    expect(isThemeOption(option)).toBe(true);
  });

  it.each([undefined, '', 'sepia'])('rejects %s', (value) => {
    expect(isThemeOption(value)).toBe(false);
  });

  it.each(THEME_OPTIONS)('labels %s for people', (option) => {
    expect(THEME_LABELS[option]).toMatch(/^[A-Z][a-z]+$/);
  });
});
