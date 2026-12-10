'use client';

import { openCommandPalette, usePaletteShortcut } from '@/features/command-palette';
import styles from './footer.module.css';

export function FooterSearchButton() {
  const shortcut = usePaletteShortcut();

  return (
    <button
      type="button"
      className={styles.search}
      aria-keyshortcuts={shortcut.aria}
      onClick={openCommandPalette}
    >
      Search everything <kbd className={styles.kbd}>{shortcut.hint}</kbd>
    </button>
  );
}
