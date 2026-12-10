'use client';

import { siteConfig } from '@/config/site';
import { useTheme } from '@/lib/next-themes';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import styles from './comments.module.css';

export const COMMENTS_ROOT_MARGIN = '400px';

const Giscus = lazy(() => import('@/lib/giscus').then((mod) => ({ default: mod.Giscus })));

export const Comments = () => {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearViewport(true);
        }
      },
      { rootMargin: COMMENTS_ROOT_MARGIN },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={styles.comments}>
      {nearViewport && (
        <Suspense>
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
        </Suspense>
      )}
    </div>
  );
};
