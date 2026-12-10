'use client';

import { openCommandPalette } from '@/features/command-palette';
import { useClientSnapshot } from '@/hooks/use-client-snapshot';
import styles from './explore-button.module.css';

const getClientModifierKey = () => (/Mac|iP/.test(navigator.platform) ? '⌘' : 'Ctrl');
const getServerModifierKey = () => '⌘';

export function ExploreButton() {
  const modifierKey = useClientSnapshot(getClientModifierKey, getServerModifierKey);

  return (
    <button
      type="button"
      className={styles.button}
      aria-keyshortcuts="Meta+K Control+K"
      onClick={openCommandPalette}
    >
      Explore everything <kbd className={styles.kbd}>{modifierKey} K</kbd>
    </button>
  );
}
