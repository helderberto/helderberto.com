import { PageHero } from '@/components';
import { InstallTabs } from './install-tabs';
import { installOptions } from './install-options';
import styles from './skills-hero.module.css';

interface SkillsHeroProps {
  skillCount: number;
  agentCount: number;
}

const heroOptions = installOptions.slice(0, 3);

export function SkillsHero({ skillCount, agentCount }: SkillsHeroProps) {
  return (
    <PageHero
      eyebrow={`agent-skills · ${skillCount} skills · ${agentCount} agents`}
      title="From a fuzzy idea to a merged PR, one command at a time."
      lede="My engineering workflow, written as skills your coding agent loads. Each step is a command; each command pulls in the skills it needs."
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
