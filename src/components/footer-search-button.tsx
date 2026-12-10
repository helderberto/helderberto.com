'use client';

import { openCommandPalette } from '@/features/command-palette';
import styles from './footer.module.css';

export function FooterSearchButton() {
  return (
    <button
      type="button"
      className={styles.search}
      aria-keyshortcuts="Meta+K Control+K"
      onClick={openCommandPalette}
    >
      Search everything <kbd className={styles.kbd}>⌘K</kbd>
    </button>
  );
}
