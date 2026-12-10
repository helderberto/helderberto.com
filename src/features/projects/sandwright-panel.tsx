import { SANDWRIGHT_COMMAND, SANDWRIGHT_LANES } from './illustrative-data';
import styles from './panel.module.css';

export function SandwrightPanel() {
  return (
    <div className={styles.panel}>
      <p className="sr-only">Illustrative example</p>
      <p className={styles.command}>
        <span className={styles.prompt}>$</span> {SANDWRIGHT_COMMAND}
      </p>
      {SANDWRIGHT_LANES.map(({ label, status, width, color, run }) => (
        <div key={label} className={styles.lane}>
          <span>{label}</span>
          <span className={styles.track} aria-hidden="true">
            <span
              className={run ? `${styles.fill} ${styles.run}` : styles.fill}
              style={{ width, background: color }}
            />
          </span>
          <span style={{ color }}>{status}</span>
        </div>
      ))}
    </div>
  );
}
