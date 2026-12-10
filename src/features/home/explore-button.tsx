'use client';

import { useClientSnapshot } from '@/hooks/use-client-snapshot';
import styles from './explore-button.module.css';

const isApple = () => /Mac|iP/.test(navigator.platform);
const getClientModifierKey = () => (isApple() ? '⌘' : 'Ctrl');
const getServerModifierKey = () => '⌘';

// The palette listens for its shortcut on window, so the button replays it.
const pressPaletteShortcut = () => {
  const apple = isApple();
  window.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', metaKey: apple, ctrlKey: !apple, bubbles: true }),
  );
};

export function ExploreButton() {
  const modifierKey = useClientSnapshot(getClientModifierKey, getServerModifierKey);

  return (
    <button
      type="button"
      className={styles.button}
      aria-keyshortcuts="Meta+K Control+K"
      onClick={pressPaletteShortcut}
    >
      Explore everything <kbd className={styles.kbd}>{modifierKey} K</kbd>
    </button>
  );
}
