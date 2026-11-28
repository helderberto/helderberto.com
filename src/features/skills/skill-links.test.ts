import type { Skill } from '@/types/skills';
import { describe, expect, it } from 'vitest';
import { toSkillLinks } from './skill-links';

const skill = (name: string, command: string | null): Skill => ({
  name,
  command,
  tier: 'typed',
  group: 'SDLC workflow',
  blurb: '',
  url: '',
});

describe('toSkillLinks', () => {
  it('links a flow step to its tab', () => {
    expect(toSkillLinks([skill('grill', '/hb:grill')])).toEqual([
      { name: 'grill', command: '/hb:grill', href: '/skills#flow-tab-grill' },
    ]);
  });

  it('links any other skill to its catalog card', () => {
    expect(toSkillLinks([skill('domain-modeling', null)])).toEqual([
      {
        name: 'domain-modeling',
        command: null,
        href: '/skills#domain-modeling',
      },
    ]);
  });
});
