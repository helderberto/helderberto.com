'use client';

import { Icon } from '@/components/icon';
import { Logo } from '@/components/logo';
import { useThemeOption } from '@/features/theme';
import type { Post } from '@/types/post';
import type { SkillLink } from '@/types/skills';
import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './command-palette.module.css';
import { getPaletteItems, type PaletteItem } from './palette-items';
import { PaletteList } from './palette-list';
import { useNavigateAndFocus } from './use-navigate-and-focus';
import { usePaletteShortcut } from './use-palette-shortcut';

interface PaletteDialogProps {
  posts: Post[];
  skills: SkillLink[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PaletteDialog({ posts, skills, open, onOpenChange }: PaletteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);
  const navigate = useNavigateAndFocus();
  const shortcut = usePaletteShortcut();
  const { theme, setTheme } = useThemeOption();
  const returnFocusRef = useRef<HTMLElement | null>(null);

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery('');
      setActiveIndex(0);
    }
  }

  const items = useMemo(
    () =>
      getPaletteItems({
        posts,
        skills,
        query,
        theme,
        navigate,
        setTheme,
      }),
    [posts, skills, query, theme, navigate, setTheme],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) {
        onOpenChange(false);
      }
    };
    dialog.addEventListener('click', closeOnBackdrop);
    return () => dialog.removeEventListener('click', closeOnBackdrop);
  }, [onOpenChange]);

  useEffect(() => {
    const active = items[activeIndex];
    if (active) {
      document.getElementById(active.id)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, items]);

  const select = (item: PaletteItem) => {
    onOpenChange(false);
    item.run();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (items.length === 0) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % items.length);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + items.length) % items.length);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const item = items[activeIndex];
      if (item) {
        select(item);
      }
    }
  };

  const activeId = items[activeIndex]?.id;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={() => onOpenChange(false)}
      aria-label="Command palette"
    >
      <div className={styles.inputWrapper}>
        <Icon name="search" size={1.25} className={styles.searchIcon} />
        <input
          id="command-palette-input"
          name="command-palette-query"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-listbox"
          aria-activedescendant={activeId}
          aria-label="Search the site"
          placeholder="Search posts, projects, pages…"
          className={styles.input}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
        />
        <kbd className={styles.escKey}>esc</kbd>
      </div>

      <PaletteList
        items={items}
        activeIndex={activeIndex}
        onSelect={select}
        onActivate={setActiveIndex}
      />

      {items.length === 0 && <p className={styles.empty}>No results for &quot;{query}&quot;</p>}

      <div className={styles.footer}>
        <span>↑↓ move</span>
        <span>↵ open</span>
        <span>{shortcut.hint} toggle</span>
        <span className={styles.brand}>
          <Logo size={14} />
          helderberto
        </span>
      </div>
    </dialog>
  );
}
