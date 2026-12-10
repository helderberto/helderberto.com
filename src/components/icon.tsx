import { ICON_SHAPES, type IconName } from './icon-shapes';
import styles from './icon.module.css';

interface IconProps {
  name: IconName;
  label?: string;
  size?: number;
  className?: string;
}

export function Icon({ name, label, size = 1.5, className }: IconProps) {
  const dimension = `${size}rem`;

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={className ? `${styles.icon} ${className}` : styles.icon}
      style={{ width: dimension, height: dimension }}
    >
      {ICON_SHAPES[name]}
    </svg>
  );
}
