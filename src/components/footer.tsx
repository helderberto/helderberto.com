import { siteConfig } from '@/config/site';
import styles from './footer.module.css';

export const FOOTER_NOW = 'Now: Braga, Portugal · PagerDuty · building sandwright';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.wordmark} aria-hidden="true">
        helderberto
      </p>
      <div className={styles.meta}>
        <p className={styles.now}>
          <span className={styles.dot} aria-hidden="true" />
          {FOOTER_NOW}
        </p>
        <nav className={styles.links} aria-label="Footer navigation">
          <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="/feed.xml">RSS</a>
          <a href={`mailto:${siteConfig.author.email}`} className={styles.email}>
            {siteConfig.author.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
