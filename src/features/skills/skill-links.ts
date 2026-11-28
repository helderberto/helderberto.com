import type { Skill, SkillLink } from '@/types/skills';
import { flowSteps } from './flow-steps';

export const flowTabId = (name: string) => `flow-tab-${name}`;

/** Where each skill lives on /skills: its flow tab, else its catalog card. */
export function toSkillLinks(skills: Skill[]): SkillLink[] {
  const steps = new Set(flowSteps.map((step) => step.name));
  return skills.map(({ name, command }) => ({
    name,
    command,
    href: `/skills#${steps.has(name) ? flowTabId(name) : name}`,
  }));
}
