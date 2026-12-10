import { PageFrame, PageHero, PageTransition } from '@/components';
import { siteConfig } from '@/config/site';
import { aboutHeadline, aboutLede, Changelog, demoteHeadings, Facts } from '@/features/about';
import type { AboutFact, Release } from '@/features/about';
import { MarkdownContent } from '@/features/markdown';
import Image from 'next/image';
import styles from './about-view.module.css';

interface AboutViewProps {
  body: string;
  facts: AboutFact[];
  releases: Release[];
}

export function AboutView({ body, facts, releases }: Readonly<AboutViewProps>) {
  return (
    <PageTransition>
      <PageFrame>
        <PageHero eyebrow="About" title={aboutHeadline} lede={aboutLede} />
        <Facts facts={facts} />
        <Changelog releases={releases} />
        <section className={styles.detail} aria-labelledby="detail-title">
          <Image
            src="/about-photo.webp"
            alt="Helder Burato Berto smiling in sunglasses at a marina"
            width={640}
            height={640}
            className={styles.photo}
            loading="eager"
            fetchPriority="high"
          />
          <div className={styles.prose}>
            <h2 id="detail-title" className={styles.title}>
              The longer version
            </h2>
            <MarkdownContent content={demoteHeadings(body)} />
          </div>
        </section>
        <section className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.title}>
            Let&apos;s build something.
          </h2>
          <div className={styles.actions}>
            <a href={`mailto:${siteConfig.author.email}`} className={styles.primary}>
              {siteConfig.author.email}
            </a>
            <a href={siteConfig.resumeUrl} className={styles.secondary}>
              Resume
            </a>
          </div>
        </section>
      </PageFrame>
    </PageTransition>
  );
}
