'use client';
import { siteConfig } from '@/config/site';
import { AppearanceControl } from '@/features/theme';
import { Menu, X } from '@/lib/lucide-react';
import { SiteLink } from './site-link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from './nav-links';
import styles from './mobile-menu.module.css';

export const MENU_ID = 'menu';
export const DESKTOP_QUERY = '(min-width: 40rem)';
const APPEARANCE_LABEL_ID = 'appearance-label';
const FOCUSABLE = 'a[href], button, input:checked';

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);
  const leftForDesktopRef = useRef(false);

  if (open && pathname !== openedAt) {
    setOpen(false);
  }

  useEffect(() => {
    if (open) {
      sheetRef.current?.querySelector<HTMLElement>('a')?.focus();
    } else if (wasOpenRef.current && !leftForDesktopRef.current) {
      buttonRef.current?.focus();
    }
    leftForDesktopRef.current = false;
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: { matches: boolean }) => {
      if (event.matches) {
        // The button is hidden at this width, so drop focus instead of returning it.
        leftForDesktopRef.current = true;
        (document.activeElement as HTMLElement | null)?.blur();
        setOpen(false);
      }
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      const stops = [
        buttonRef.current,
        ...(sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
      ];
      const [first] = stops;
      const last = stops.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((value) => !value);
  };
  const Icon = open ? X : Menu;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={open ? `${styles.button} ${styles.on}` : styles.button}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={toggle}
      >
        <Icon className={styles.icon} aria-hidden="true" />
      </button>
      {open && (
        <>
          <button
            type="button"
            className={styles.scrim}
            aria-label="Close menu"
            tabIndex={-1}
            onClick={close}
          />
          <nav ref={sheetRef} id={MENU_ID} className={styles.sheet} aria-label="Main navigation">
            <ul className={styles.nav}>
              {NAV_LINKS.map(({ href, label }) => {
                const current = pathname === href;
                return (
                  <li key={href}>
                    <SiteLink
                      href={href}
                      aria-current={current ? 'page' : undefined}
                      onClick={close}
                    >
                      {label}
                      {current ? (
                        <span className={styles.dot} aria-hidden="true" />
                      ) : (
                        <span className={styles.arrow} aria-hidden="true">
                          →
                        </span>
                      )}
                    </SiteLink>
                  </li>
                );
              })}
            </ul>
            <a href={siteConfig.resumeUrl} className={styles.cta} onClick={close}>
              Resume
            </a>
            <div className={styles.row}>
              <span id={APPEARANCE_LABEL_ID} className={styles.rowLabel}>
                Appearance
              </span>
              <AppearanceControl labelled labelId={APPEARANCE_LABEL_ID} name="appearance-menu" />
            </div>
            <a href={`mailto:${siteConfig.author.email}`} className={styles.meta}>
              {siteConfig.author.email}
            </a>
          </nav>
        </>
      )}
    </>
  );
}
