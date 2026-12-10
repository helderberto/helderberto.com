import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/google', () => {
  const font = vi.fn(({ variable }: { variable: string }) => ({ variable: `class${variable}` }));
  return { Geist: font, Geist_Mono: font, Sora: font };
});

async function loadFonts() {
  vi.resetModules();
  const google = await import('next/font/google');
  const fonts = await import('./fonts');
  return { google, fonts };
}

describe('fonts', () => {
  it('exposes each font as a CSS variable class', async () => {
    const { fonts } = await loadFonts();

    expect(fonts.fontVariableClassNames).toBe(
      [
        `class${fonts.FONT_VARIABLES.sans}`,
        `class${fonts.FONT_VARIABLES.mono}`,
        `class${fonts.FONT_VARIABLES.brand}`,
      ].join(' '),
    );
  });

  it('self-hosts the latin subset with font-display swap', async () => {
    const { google, fonts } = await loadFonts();

    expect(google.Geist).toHaveBeenCalledWith(
      expect.objectContaining({
        subsets: ['latin'],
        display: 'swap',
        variable: fonts.FONT_VARIABLES.sans,
      }),
    );
    expect(google.Geist_Mono).toHaveBeenCalledWith(
      expect.objectContaining({
        subsets: ['latin'],
        display: 'swap',
        variable: fonts.FONT_VARIABLES.mono,
      }),
    );
  });

  it('loads Sora at weight 600 only', async () => {
    const { google, fonts } = await loadFonts();

    expect(google.Sora).toHaveBeenCalledWith({
      subsets: ['latin'],
      display: 'swap',
      weight: '600',
      variable: fonts.FONT_VARIABLES.brand,
    });
  });

  it('skips preloading Geist Mono, which only sets short labels', async () => {
    const { google } = await loadFonts();

    expect(google.Geist_Mono).toHaveBeenCalledWith(expect.objectContaining({ preload: false }));
  });

  it('keeps Sora preloaded because the nav wordmark shows above the fold on every route', async () => {
    const { google } = await loadFonts();

    expect(google.Sora).toHaveBeenCalledWith(expect.not.objectContaining({ preload: false }));
  });
});
