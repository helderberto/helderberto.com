import { siteConfig } from '@/config/site';
import { NAV_LINKS } from './header';
import { FooterSearchButton } from './footer-search-button';
import { Logo, Wordmark } from './logo';
import { SiteLink } from './site-link';
import styles from './footer.module.css';

export const FOOTER_NOW = 'Now: Braga, Portugal · PagerDuty · building sandwright';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={`${styles.plus} ${styles.plusLeft}`} aria-hidden="true">
          +
        </span>
        <span className={`${styles.plus} ${styles.plusRight}`} aria-hidden="true">
          +
        </span>
        <span className={styles.edge} aria-hidden="true" />
        <span className={styles.edgeDot} aria-hidden="true" />
        <div className={styles.columns}>
          <div className={styles.brand}>
            <SiteLink href="/" className={styles.home}>
              <Logo />
              <Wordmark />
            </SiteLink>
            <p className={styles.now}>
              <span className={styles.dot} aria-hidden="true" />
              {FOOTER_NOW}
            </p>
          </div>

          <nav className={styles.column} aria-label="Site">
            <span className={styles.heading}>Site</span>
            {NAV_LINKS.map(({ href, label }) => (
              <SiteLink key={href} href={href} className={styles.link}>
                {label}
              </SiteLink>
            ))}
            <a href={siteConfig.resumeUrl} className={styles.link}>
              Resume
            </a>
          </nav>

          <nav className={styles.column} aria-label="Elsewhere">
            <span className={styles.heading}>Elsewhere</span>
            <a
              href={siteConfig.social.github}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={siteConfig.social.linkedin}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="/feed.xml" className={styles.link}>
              RSS
            </a>
          </nav>

          <div className={styles.column}>
            <span className={styles.heading}>Say hello</span>
            <a
              href={`mailto:${siteConfig.author.email}`}
              className={`${styles.link} ${styles.email}`}
            >
              {siteConfig.author.email}
            </a>
            <FooterSearchButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
