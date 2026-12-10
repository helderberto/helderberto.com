'use client';

import { useClientSnapshot } from '@/hooks/use-client-snapshot';
import { Icon } from '@/components/icon';
import type { Post } from '@/types/post';
import type { SkillLink } from '@/types/skills';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import styles from './command-palette.module.css';
import { OPEN_COMMAND_PALETTE_EVENT, openCommandPalette } from './open-command-palette';

const PaletteDialog = dynamic(() => import('./palette-dialog').then((mod) => mod.PaletteDialog), {
  ssr: false,
});

// Node exposes navigator too, so detect the OS only in the browser.
const getClientModifierKey = () => (/Mac|iP/.test(navigator.platform) ? '⌘' : 'Ctrl');
const getServerModifierKey = () => '⌘';

interface CommandPaletteProps {
  posts: Post[];
  skills: SkillLink[];
}

export function CommandPalette({ posts, skills }: CommandPaletteProps) {
  const [requested, setRequested] = useState(false);
  const [open, setOpen] = useState(false);
  const modifierKey = useClientSnapshot(getClientModifierKey, getServerModifierKey);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setRequested(true);
        setOpen((current) => !current);
      }
    };
    const onOpenRequest = () => {
      setRequested(true);
      setOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenRequest);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenRequest);
    };
  }, []);

  return (
    <>
      <button type="button" className={styles.trigger} onClick={openCommandPalette}>
        <Icon name="search" size={1} className={styles.triggerIcon} />
        <span className={styles.triggerLabel}>Search</span>{' '}
        <kbd className={styles.kbd}>{modifierKey} K</kbd>
      </button>

      {requested && (
        <PaletteDialog posts={posts} skills={skills} open={open} onOpenChange={setOpen} />
      )}
    </>
  );
}
