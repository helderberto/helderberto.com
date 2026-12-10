'use client';

import { openCommandPalette, usePaletteShortcut } from '@/features/command-palette';
import styles from './explore-button.module.css';

export function ExploreButton() {
  const shortcut = usePaletteShortcut();

  return (
    <button
      type="button"
      className={styles.button}
      aria-keyshortcuts={shortcut.aria}
      onClick={openCommandPalette}
    >
      Explore everything <kbd className={styles.kbd}>{shortcut.hint}</kbd>
    </button>
  );
}
