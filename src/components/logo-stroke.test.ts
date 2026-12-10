import { describe, expect, it } from 'vitest';
import { LOGO_LARGE_STROKE, LOGO_STROKES, logoStrokeWidth } from './logo-stroke';

describe('logoStrokeWidth', () => {
  it.each([
    [16, 7],
    [24, 6],
    [32, 5.5],
    [48, 5],
    [96, 5],
  ])('uses the tuned stroke at %ipx', (size, width) => {
    expect(logoStrokeWidth(size)).toBe(width);
  });

  it('rounds up to the next tuned size between steps', () => {
    expect(logoStrokeWidth(20)).toBe(LOGO_STROKES[1].width);
    expect(logoStrokeWidth(40)).toBe(LOGO_LARGE_STROKE);
  });
});
