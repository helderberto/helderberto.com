import type { Post } from '@/types/post';
import type { SkillLink } from '@/types/skills';
import { SiteLink } from './site-link';
import { siteConfig } from '@/config/site';
import { CommandPalette } from '@/features/command-palette';
import { AppearanceControl } from '@/features/theme';
import { Logo, Wordmark } from './logo';
import { MainNav } from './main-nav';
import { MobileMenu } from './mobile-menu';
import { NAV_LINKS } from './nav-links';
import styles from './header.module.css';

export { NAV_LINKS };

interface HeaderProps {
  posts: Post[];
  skills: SkillLink[];
}

export const Header = ({ posts, skills }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <SiteLink href="/" className={styles.brand}>
          <Logo />
          <Wordmark />
        </SiteLink>

        <div className={styles.right}>
          <MainNav links={NAV_LINKS} />
          <div className={styles.palette}>
            <CommandPalette posts={posts} skills={skills} />
          </div>
          <div className={styles.appearance}>
            <AppearanceControl />
          </div>
          <a href={siteConfig.resumeUrl} className={styles.resume}>
            Resume
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};
