'use client';

import { Monitor, Moon, Sun, type LucideIcon } from '@/lib/lucide-react';
import { THEME_LABELS, THEME_OPTIONS, type ThemeOption } from './theme-options';
import styles from './appearance-control.module.css';
import { useThemeOption } from './use-theme-option';

const THEME_ICONS: Record<ThemeOption, LucideIcon> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

interface AppearanceControlProps {
  labelled?: boolean;
  labelId?: string;
  name?: string;
}

export function AppearanceControl({
  labelled = false,
  labelId,
  name = 'appearance',
}: Readonly<AppearanceControlProps>) {
  const { theme, setTheme } = useThemeOption();

  return (
    <div
      role="radiogroup"
      aria-label={labelId ? undefined : 'Appearance'}
      aria-labelledby={labelId}
      className={labelled ? `${styles.group} ${styles.labelled}` : styles.group}
    >
      {THEME_OPTIONS.map((option) => {
        const Icon = THEME_ICONS[option];

        return (
          <label key={option} className={styles.segment} title={THEME_LABELS[option]}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={theme === option}
              onChange={() => setTheme(option)}
              className={styles.input}
            />
            <Icon className={styles.icon} aria-hidden="true" />
            <span className={labelled ? styles.text : 'sr-only'}>{THEME_LABELS[option]}</span>
          </label>
        );
      })}
    </div>
  );
}
