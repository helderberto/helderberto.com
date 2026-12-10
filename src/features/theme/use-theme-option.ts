'use client';

import { useClientSnapshot } from '@/hooks/use-client-snapshot';
import { useTheme } from '@/lib/next-themes';
import { DEFAULT_THEME, isThemeOption, type ThemeOption } from './theme-options';

export function useThemeOption() {
  const { theme, setTheme } = useTheme();
  const mounted = useClientSnapshot(
    () => true,
    () => false,
  );

  const current: ThemeOption = mounted && isThemeOption(theme) ? theme : DEFAULT_THEME;

  return { theme: current, setTheme: (option: ThemeOption) => setTheme(option) };
}
