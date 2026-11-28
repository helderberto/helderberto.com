import type { SkillsCatalogDto } from '@/types/skills';
import { describe, expect, it } from 'vitest';
import { toSkillsCatalog } from './catalog-mapper';

const dto: SkillsCatalogDto = {
  version: '1.2.3',
  repo: 'https://github.com/helderberto/agent-skills',
  skills: [
    {
      name: 'to-stack',
      command: '/hb:to-stack',
      tier: 'typed',
      phase: null,
      group: 'Git & release',
      blurb: 'Typed: split a large branch into a stack of small PRs',
      description: 'Split a branch.',
      url: 'https://github.com/helderberto/agent-skills/blob/main/skills/to-stack/SKILL.md',
    },
  ],
  agents: [
    {
      name: 'parity-auditor',
      description: 'Audit code migrations.\n',
      url: 'https://github.com/helderberto/agent-skills/blob/main/agents/parity-auditor.md',
    },
  ],
};

describe('toSkillsCatalog', () => {
  it('maps the repo to its url and the changelog of its version', () => {
    const catalog = toSkillsCatalog(dto);

    expect(catalog.version).toBe('1.2.3');
    expect(catalog.repoUrl).toBe('https://github.com/helderberto/agent-skills');
    expect(catalog.changelogUrl).toBe(
      'https://github.com/helderberto/agent-skills/releases/tag/v1.2.3',
    );
  });

  it('drops the "Typed:" prefix the tier badge already shows', () => {
    const [skill] = toSkillsCatalog(dto).skills;

    expect(skill).toEqual({
      name: 'to-stack',
      command: '/hb:to-stack',
      tier: 'typed',
      group: 'Git & release',
      blurb: 'Split a large branch into a stack of small PRs',
      url: dto.skills[0].url,
    });
  });

  it('drops README cross-references and keeps other link text', () => {
    const [skill] = toSkillsCatalog({
      ...dto,
      skills: [
        {
          ...dto.skills[0],
          blurb:
            'Pick a [tracker](https://example.com). See [below](#where-specs-live)',
        },
      ],
    }).skills;

    expect(skill.blurb).toBe('Pick a tracker.');
  });

  it('shortens a long blurb to the first sentence of the description', () => {
    const [skill] = toSkillsCatalog({
      ...dto,
      skills: [
        {
          ...dto.skills[0],
          blurb: `Typed: ${'split, check, and open a stack '.repeat(5)}`,
          description:
            'Split a branch into a stack of small PRs. Use when a PR is too big.',
        },
      ],
    }).skills;

    expect(skill.blurb).toBe('Split a branch into a stack of small PRs');
  });

  it('keeps a blurb of up to 140 characters', () => {
    const blurb = 'a'.repeat(140);
    const [skill] = toSkillsCatalog({
      ...dto,
      skills: [{ ...dto.skills[0], blurb }],
    }).skills;

    expect(skill.blurb).toBe(`A${'a'.repeat(139)}`);
  });

  it('trims agent descriptions', () => {
    expect(toSkillsCatalog(dto).agents).toEqual([
      {
        name: 'parity-auditor',
        description: 'Audit code migrations.',
        url: dto.agents[0].url,
      },
    ]);
  });
});
