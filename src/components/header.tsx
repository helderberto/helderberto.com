'use client';
import type { Post } from '@/types/post';
import type { SkillLink } from '@/types/skills';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { CommandPalette } from '@/features/command-palette';
import { AppearanceControl } from '@/features/theme';
import { Logo, Wordmark } from './logo';
import styles from './header.module.css';

export const NAV_LINKS = [
  { href: '/posts', label: 'Posts' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/about', label: 'About' },
];

interface HeaderProps {
  posts: Post[];
  skills: SkillLink[];
}

export const Header = ({ posts, skills }: HeaderProps) => {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <Logo />
          <Wordmark />
        </Link>

        <div className={styles.right}>
          <nav className={styles.nav} aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={styles.link}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className={styles.palette}>
            <CommandPalette posts={posts} skills={skills} />
          </div>
          <div className={styles.appearance}>
            <AppearanceControl />
          </div>
          <a href={siteConfig.resumeUrl} className={styles.resume}>
            Resume
          </a>
        </div>
      </div>
    </header>
  );
};
