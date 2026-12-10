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
    <section aria-labelledby="skills-title" className={styles.hero}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>
          agent-skills · {skillCount} skills · {agentCount} agents
        </p>
        <h1 id="skills-title" className={styles.title}>
          From a fuzzy idea to a merged PR, one command at a time.
        </h1>
        <p className={styles.lead}>
          My engineering workflow, written as skills your coding agent loads. Each step is a
          command; each command pulls in the skills it needs.
        </p>
      </div>
      <div className={styles.install}>
        <InstallTabs options={heroOptions} />
        <a href="#install" className={styles.more}>
          More agents
        </a>
      </div>
    </section>
  );
}
