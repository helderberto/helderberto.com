import { describe, expect, it } from 'vitest';
import { loadShareFonts, SHARE_FONT_FILES } from './share-fonts';

describe('loadShareFonts', () => {
  it('loads every font as a WOFF file Satori can read', async () => {
    const fonts = await loadShareFonts();

    expect(fonts.map(({ name, weight }) => ({ name, weight }))).toEqual(
      SHARE_FONT_FILES.map(({ name, weight }) => ({ name, weight })),
    );
    for (const { data } of fonts) {
      expect(data.subarray(0, 4).toString('ascii')).toBe('wOFF');
    }
  });
});
