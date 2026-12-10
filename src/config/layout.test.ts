import { describe, expect, it } from 'vitest';
import { BREAKPOINTS, LAYOUT } from './layout';

const rem = (value: string) => Number.parseFloat(value);

describe('layout config', () => {
  it('orders the breakpoints from mobile to frame width', () => {
    expect(rem(BREAKPOINTS.tablet)).toBeLessThan(rem(BREAKPOINTS.desktop));
    expect(rem(BREAKPOINTS.desktop)).toBeLessThan(rem(BREAKPOINTS.frame));
  });

  it('frames the page at the frame breakpoint', () => {
    expect(BREAKPOINTS.frame).toBe(LAYOUT.pageMax);
  });

  it('keeps reading text narrower than the frame', () => {
    expect(rem(LAYOUT.measure)).toBeLessThan(rem(LAYOUT.pageMax));
  });
});
