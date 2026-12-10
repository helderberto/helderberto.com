import { describe, expect, it } from 'vitest';
import { FEATURES, HERO_HEADLINE, HERO_LEDE } from './home-content';

describe('home content', () => {
  it('ends the headline and lede as sentences', () => {
    expect(HERO_HEADLINE).toMatch(/\.$/);
    expect(HERO_LEDE).toMatch(/\.$/);
  });

  it('has three feature cells with distinct icons', () => {
    expect(FEATURES).toHaveLength(3);
    expect(new Set(FEATURES.map(({ icon }) => icon)).size).toBe(3);
  });
});
