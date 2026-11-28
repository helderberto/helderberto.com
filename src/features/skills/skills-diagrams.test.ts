import fs from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { getSkillsDiagrams } from './skills-diagrams';

describe('getSkillsDiagrams', () => {
  it('reads the review and build diagrams, in that order', () => {
    const [review, build] = getSkillsDiagrams();

    expect(review).toMatch(/accTitle: \/hb:review/);
    expect(build).toMatch(/accTitle: \/hb:build --all/);
  });

  it('returns only the mermaid fences of content/skills-diagrams.md', () => {
    vi.spyOn(fs, 'readFileSync').mockReturnValue(
      '# Title\n\n```mermaid\nflowchart LR\n  A --> B\n```\n\n```js\nx\n```',
    );

    expect(getSkillsDiagrams()).toEqual(['flowchart LR\n  A --> B']);
  });
});
