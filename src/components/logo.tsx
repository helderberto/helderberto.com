import { logoStrokeWidth } from './logo-stroke';
import styles from './logo.module.css';

interface LogoProps {
  size?: number;
  label?: string;
}

export function Logo({ size = 24, label }: LogoProps) {
  const dimension = `${size / 16}rem`;

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={styles.mark}
      style={{ width: dimension, height: dimension }}
    >
      <g strokeWidth={logoStrokeWidth(size)}>
        <path d="M18 14 V50" />
        <path d="M18 36 A14 14 0 0 1 46 36 V50" />
        <circle cx="18" cy="12" r="5.5" className={styles.hollow} />
        <circle cx="18" cy="52" r="5.5" className={styles.solid} />
        <circle cx="46" cy="52" r="5.5" className={styles.solid} />
      </g>
    </svg>
  );
}

export function Wordmark() {
  return <span className={styles.wordmark}>helderberto</span>;
}
