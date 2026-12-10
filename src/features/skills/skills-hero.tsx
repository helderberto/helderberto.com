import { PageHero } from '@/components';
import { InstallTabs } from './install-tabs';
import { HERO_AGENTS, installOptions } from './install-options';
import { SKILLS_HEADING, SKILLS_LEDE } from './skills-content';
import styles from './skills-hero.module.css';

interface SkillsHeroProps {
  skillCount: number;
  agentCount: number;
}

const heroOptions = HERO_AGENTS.flatMap((agent) =>
  installOptions.filter((option) => option.agent === agent),
);

export function SkillsHero({ skillCount, agentCount }: SkillsHeroProps) {
  return (
    <PageHero
      eyebrow={`agent-skills · ${skillCount} skills · ${agentCount} agents`}
      title={SKILLS_HEADING}
      lede={SKILLS_LEDE}
      aside={
        <div className={styles.install}>
          <InstallTabs options={heroOptions} />
          <a href="#install" className={styles.more}>
            More agents
          </a>
        </div>
      }
    />
  );
}
