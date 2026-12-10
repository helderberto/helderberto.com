import { GROVE_QUERY, GROVE_SESSIONS } from './illustrative-data';
import styles from './panel.module.css';

export function GrovePanel() {
  return (
    <div className={styles.panel}>
      <p className="sr-only">Illustrative example</p>
      <p className={styles.query}>
        grove ▸ <span className={styles.text}>{GROVE_QUERY}</span>
        <span className={styles.caret} aria-hidden="true">
          ▍
        </span>
      </p>
      {GROVE_SESSIONS.map(({ label, agent, age, color }, index) => (
        <div
          key={label}
          className={index === 0 ? `${styles.session} ${styles.selected}` : styles.session}
        >
          <span className={styles.prompt} aria-hidden="true">
            {index === 0 ? '›' : ''}
          </span>
          <span>{label}</span>
          <span style={{ color }}>{agent}</span>
          <span className={styles.age}>{age}</span>
        </div>
      ))}
    </div>
  );
}
