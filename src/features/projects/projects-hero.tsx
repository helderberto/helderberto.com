import { siteConfig } from '@/config/site';
import styles from './projects-hero.module.css';

export function ProjectsHero() {
  return (
    <section aria-labelledby="projects-title" className={styles.hero}>
      <p className={styles.eyebrow}>
        Open source · {siteConfig.social.github.replace('https://', '')}
      </p>
      <h1 id="projects-title" className={styles.title}>
        Built in the open.
      </h1>
      <p className={styles.lede}>
        Tools for coding agents, React hooks, and the configs every project of mine runs on. Stars
        and dates come from GitHub at build time.
      </p>
    </section>
  );
}
