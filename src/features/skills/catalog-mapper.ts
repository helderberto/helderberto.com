import type {
  Skill,
  SkillDto,
  SkillsCatalog,
  SkillsCatalogDto,
} from '@/types/skills';

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// The README's in-page "See [below](#...)" points nowhere on this site.
function plainBlurb(blurb: string) {
  return capitalize(
    blurb
      .replace(/^Typed:\s*/, '')
      .replace(/\s*See \[[^\]]*\]\(#[^)]*\)\.?/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'),
  );
}

function toSkill({ name, command, tier, group, blurb, url }: SkillDto): Skill {
  return {
    name,
    command,
    tier,
    group,
    blurb: plainBlurb(blurb),
    url,
  };
}

export function toSkillsCatalog(dto: SkillsCatalogDto): SkillsCatalog {
  return {
    version: dto.version,
    repoUrl: dto.repo,
    changelogUrl: `${dto.repo}/releases/tag/v${dto.version}`,
    skills: dto.skills.map(toSkill),
    agents: dto.agents.map(({ name, description, url }) => ({
      name,
      description: description.trim(),
      url,
    })),
  };
}
