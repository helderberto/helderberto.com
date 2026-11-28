import type { Skill } from '@/types/skills';
import { describe, expect, it } from 'vitest';
import { groupSkills } from './group-skills';

function skill(name: string, group: string): Skill {
  return { name, group, command: null, tier: 'model', blurb: '', url: '' };
}

describe('groupSkills', () => {
  it('groups skills in README order, keeping their order within a group', () => {
    const groups = groupSkills(
      [
        skill('commit', 'Git & release'),
        skill('check', 'Verify'),
        skill('to-adr', 'Git & release'),
      ],
      [],
    );

    expect(groups.map((group) => group.name)).toEqual([
      'Verify',
      'Git & release',
    ]);
    expect(groups[1].skills.map((s) => s.name)).toEqual(['commit', 'to-adr']);
  });

  it('leaves out excluded skills and groups they empty', () => {
    const groups = groupSkills(
      [skill('build', 'SDLC workflow'), skill('tdd', 'Build & test')],
      ['build'],
    );

    expect(groups).toEqual([
      { name: 'Build & test', skills: [skill('tdd', 'Build & test')] },
    ]);
  });

  it('puts unknown groups last', () => {
    const groups = groupSkills(
      [skill('new', 'Something new'), skill('tdd', 'Build & test')],
      [],
    );

    expect(groups.map((group) => group.name)).toEqual([
      'Build & test',
      'Something new',
    ]);
  });
});
