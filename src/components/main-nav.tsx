'use client';

import { SiteLink } from './site-link';
import { usePathname } from 'next/navigation';
import styles from './header.module.css';

interface MainNavProps {
  links: { href: string; label: string }[];
}

export function MainNav({ links }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      {links.map(({ href, label }) => (
        <SiteLink
          key={href}
          href={href}
          className={styles.link}
          aria-current={pathname === href ? 'page' : undefined}
        >
          {label}
        </SiteLink>
      ))}
    </nav>
  );
}
