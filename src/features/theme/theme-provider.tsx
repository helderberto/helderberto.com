'use client';

import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from '@/lib/next-themes';
import { useEffect } from 'react';
import { themeCookie } from './theme-cookie';

function ShareTheme() {
  const { theme } = useTheme();

  useEffect(() => {
    if (theme) {
      document.cookie = themeCookie({ theme, hostname: location.hostname });
    }
  }, [theme]);

  return null;
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <ShareTheme />
      {children}
    </NextThemesProvider>
  );
}
