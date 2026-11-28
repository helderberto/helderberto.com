import type { Skill } from '@/types/skills';

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

// The README's order, from spec to ship, then the tools around it.
const groupOrder = [
  'SDLC workflow',
  'Build & test',
  'Verify',
  'Review & audit',
  'Git & release',
  'Design & discovery',
  'Session, meta & writing',
];

function rank(group: string) {
  const index = groupOrder.indexOf(group);
  return index === -1 ? groupOrder.length : index;
}

/** Groups the skills not listed in `exclude`, in README order. */
export function groupSkills(skills: Skill[], exclude: string[]): SkillGroup[] {
  const groups = new Map<string, Skill[]>();
  for (const skill of skills) {
    if (exclude.includes(skill.name)) {
      continue;
    }
    groups.set(skill.group, [...(groups.get(skill.group) ?? []), skill]);
  }
  return [...groups]
    .map(([name, members]) => ({ name, skills: members }))
    .sort((a, b) => rank(a.name) - rank(b.name));
}
