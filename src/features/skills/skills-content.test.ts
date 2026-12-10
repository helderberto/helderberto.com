import { describe, expect, it } from 'vitest';
import { SKILLS_HEADING, SKILLS_LEDE } from './skills-content';

describe('skills content', () => {
  it('ends the heading and lede as sentences', () => {
    expect(SKILLS_HEADING).toMatch(/\.$/);
    expect(SKILLS_LEDE).toMatch(/\.$/);
  });
});
