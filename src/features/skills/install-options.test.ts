import { describe, expect, it } from 'vitest';
import { ANY_AGENT, HERO_AGENTS, installOptions } from './install-options';

describe('installOptions', () => {
  it('has an option for every hero agent', () => {
    HERO_AGENTS.forEach((agent) => {
      expect(installOptions.map((option) => option.agent)).toContain(agent);
    });
  });

  it('keeps agent names unique', () => {
    const names = installOptions.map((option) => option.agent);

    expect(new Set(names).size).toBe(names.length);
  });

  it('labels the any-agent option in title case', () => {
    expect(ANY_AGENT).toBe('Any Agent');
    expect(installOptions.some((option) => option.agent === ANY_AGENT)).toBe(true);
  });
});
