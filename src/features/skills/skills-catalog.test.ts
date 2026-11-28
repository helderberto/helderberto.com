import fs from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { getSkillsCatalog } from './skills-catalog';

describe('getSkillsCatalog', () => {
  it('reads every skill and agent from content/skills-catalog.json', () => {
    const catalog = getSkillsCatalog();

    expect(catalog.skills).toHaveLength(43);
    expect(catalog.agents).toHaveLength(4);
    expect(catalog.version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('maps the file through the DTO mapper', () => {
    vi.spyOn(fs, 'readFileSync').mockReturnValue(
      JSON.stringify({
        version: '1.0.0',
        repo: 'https://example.com/repo',
        skills: [],
        agents: [],
      }),
    );

    expect(getSkillsCatalog()).toEqual({
      version: '1.0.0',
      repoUrl: 'https://example.com/repo',
      changelogUrl: 'https://example.com/repo/blob/main/CHANGELOG.md',
      skills: [],
      agents: [],
    });
  });
});
