'use client';

import { siteConfig } from '@/config/site';
import { Giscus } from '@/lib/giscus';
import { useTheme } from '@/lib/next-themes';
import styles from './comments.module.css';

export const Comments = () => {
  const { resolvedTheme } = useTheme();

  return (
    <div className={styles.comments}>
      <Giscus
        repo={siteConfig.comments.repo}
        repoId={siteConfig.comments.repoId}
        category={siteConfig.comments.category}
        categoryId={siteConfig.comments.categoryId}
        mapping="pathname"
        strict="1"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme={resolvedTheme === 'dark' ? 'catppuccin_mocha' : 'catppuccin_latte'}
        lang="en"
        loading="lazy"
      />
    </div>
  );
};
