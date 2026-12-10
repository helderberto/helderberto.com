import { describe, expect, it } from 'vitest';
import { SAFE_AREA, SHARE_COLORS, SHARE_SIZE, TITLE_MAX_WIDTH } from './share-tokens';

describe('share tokens', () => {
  it('builds the glow from the brand pair', () => {
    expect(SHARE_COLORS.glowBrand.startsWith(SHARE_COLORS.brand)).toBe(true);
    expect(SHARE_COLORS.glowBrand2.startsWith(SHARE_COLORS.brand2)).toBe(true);
  });

  it('keeps the title inside the safe area', () => {
    expect(TITLE_MAX_WIDTH).toBe(SHARE_SIZE.width - 2 * SAFE_AREA);
  });
});
