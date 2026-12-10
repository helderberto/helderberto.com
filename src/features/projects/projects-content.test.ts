import { describe, expect, it } from 'vitest';
import { PROJECTS_HEADING, PROJECTS_LEDE } from './projects-content';

describe('projects content', () => {
  it('ends the heading and lede as sentences', () => {
    expect(PROJECTS_HEADING).toMatch(/\.$/);
    expect(PROJECTS_LEDE).toMatch(/\.$/);
  });
});
