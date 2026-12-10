export const THEME_OPTIONS = ['system', 'light', 'dark'] as const;

export type ThemeOption = (typeof THEME_OPTIONS)[number];

export const THEME_LABELS: Record<ThemeOption, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

export const DEFAULT_THEME: ThemeOption = 'system';

export function isThemeOption(value: string | undefined): value is ThemeOption {
  return THEME_OPTIONS.some((option) => option === value);
}
