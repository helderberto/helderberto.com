import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SAFE_AREA, SHARE_COLORS, SHARE_SIZE, TITLE_MAX_WIDTH } from './share-tokens';

const tokens = readFileSync('assets/brand/colors/tokens.css', 'utf8');
const mocha = tokens.match(/\[data-theme='dark'\]\s*{([^}]*)}/)?.[1] ?? '';
const mochaToken = (name: string) => mocha.match(new RegExp(`--${name}:\\s*(#[0-9a-f]+)`))?.[1];

describe('share tokens', () => {
  it.each([
    ['bg', SHARE_COLORS.bg],
    ['text', SHARE_COLORS.text],
    ['muted', SHARE_COLORS.muted],
    ['subtle', SHARE_COLORS.subtle],
    ['brand', SHARE_COLORS.brand],
    ['brand-2', SHARE_COLORS.brand2],
  ])('keeps --%s in sync with the Mocha token', (name, value) => {
    expect(mochaToken(name)).toBe(value);
  });

  it('builds the glow from the brand pair', () => {
    expect(SHARE_COLORS.glowBrand.startsWith(SHARE_COLORS.brand)).toBe(true);
    expect(SHARE_COLORS.glowBrand2.startsWith(SHARE_COLORS.brand2)).toBe(true);
  });

  it('keeps the title inside the safe area', () => {
    expect(TITLE_MAX_WIDTH).toBe(SHARE_SIZE.width - 2 * SAFE_AREA);
  });
});
