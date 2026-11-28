/** typed: you type it. both: you type it or the agent triggers it. model: only the agent pulls it in. */
export type SkillTier = 'typed' | 'both' | 'model';

export interface Skill {
  name: string;
  command: string | null;
  tier: SkillTier;
  group: string;
  blurb: string;
  url: string;
}

/** A skill and its anchor on /skills, for search outside the page. */
export interface SkillLink {
  name: string;
  command: string | null;
  href: string;
}

export interface SkillAgent {
  name: string;
  description: string;
  url: string;
}

export interface SkillsCatalog {
  version: string;
  repoUrl: string;
  changelogUrl: string;
  skills: Skill[];
  agents: SkillAgent[];
}

/** One skill as written in content/skills-catalog.json. */
export interface SkillDto {
  name: string;
  command: string | null;
  tier: SkillTier;
  phase: string | null;
  group: string;
  blurb: string;
  description: string;
  url: string;
}

export interface SkillAgentDto {
  name: string;
  description: string;
  url: string;
}

/** content/skills-catalog.json, generated from the agent-skills repo. */
export interface SkillsCatalogDto {
  version: string;
  repo: string;
  skills: SkillDto[];
  agents: SkillAgentDto[];
}
