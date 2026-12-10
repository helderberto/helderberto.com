import { Icon } from '@/components';
import { FEATURES } from './home-content';
import styles from './feature-cells.module.css';

export function FeatureCells() {
  return (
    <div className={styles.grid}>
      {FEATURES.map(({ icon, label, title, text }) => (
        <div key={title} className={styles.cell}>
          <span className={styles.label}>
            <Icon name={icon} size={1.25} />
            {label}
          </span>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
      ))}
    </div>
  );
}
