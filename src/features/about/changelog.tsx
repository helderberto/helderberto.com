import type { Release } from './career';
import styles from './changelog.module.css';

interface ChangelogProps {
  releases: Release[];
}

export function Changelog({ releases }: Readonly<ChangelogProps>) {
  return (
    <section className={styles.changelog} aria-labelledby="changelog-title">
      <div className={styles.head}>
        <h2 id="changelog-title" className={styles.title}>
          Changelog.
        </h2>
        <span className={styles.kicker}>Fifteen years · newest first</span>
      </div>
      <ol className={styles.releases} aria-label="Career changelog, newest first">
        {releases.map((release) => (
          <li key={release.version} className={`${styles.release} ${styles[release.tone]}`}>
            <div className={styles.summary}>
              <h3 className={styles.heading}>
                <span className={styles.version}>{release.version}</span>{' '}
                <span className={styles.name}>{release.name}</span>
              </h3>
              <span className={styles.range}>{release.range}</span>
              <span className={styles.companies}>{release.companies.join(' · ')}</span>
            </div>
            <ul className={styles.changes} aria-label={`${release.version} changes`}>
              {release.changes.map((change) => (
                <li key={change} className={styles.change}>
                  <span className={styles.sign} aria-hidden="true">
                    +
                  </span>
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
