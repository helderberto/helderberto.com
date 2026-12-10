import { SANDWRIGHT } from './sandwright-content';
import { Terminal } from './terminal';
import styles from './featured-sandwright.module.css';

export function FeaturedSandwright() {
  return (
    <section className={styles.featured} aria-labelledby="sandwright-title">
      <div className={styles.copy}>
        <span className={styles.label}>{SANDWRIGHT.label}</span>
        <h2 id="sandwright-title" className={styles.title}>
          {SANDWRIGHT.title}
        </h2>
        <p className={styles.text}>{SANDWRIGHT.text}</p>
        <a href={SANDWRIGHT.href} className={styles.link} target="_blank" rel="noopener noreferrer">
          {SANDWRIGHT.cta}
        </a>
      </div>
      <div className={styles.panel}>
        <Terminal />
      </div>
    </section>
  );
}
