'use client';

import { useClientSnapshot } from '@/hooks/use-client-snapshot';
import { isApplePlatform, shortcutKeys } from './palette-shortcut';

// Node exposes navigator too, so detect the OS only in the browser.
const getServerApple = () => true;

export function usePaletteShortcut() {
  const apple = useClientSnapshot(isApplePlatform, getServerApple);
  return { apple, ...shortcutKeys(apple) };
}
