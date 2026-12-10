import { useId } from 'react';
import styles from './page-hero.module.css';

interface PageHeroProps {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  lede?: React.ReactNode;
  aside?: React.ReactNode;
  actions?: React.ReactNode;
  size?: 'h1' | 'display';
  titleId?: string;
  centered?: boolean;
}

export function PageHero({
  title,
  eyebrow,
  lede,
  aside,
  actions,
  size = 'h1',
  centered = false,
  titleId: titleIdProp,
}: Readonly<PageHeroProps>) {
  const generatedId = useId();
  const titleId = titleIdProp ?? generatedId;

  return (
    <section
      aria-labelledby={titleId}
      className={centered ? `${styles.hero} ${styles.centered}` : styles.hero}
    >
      <div className={styles.intro}>
        {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
        <h1
          id={titleId}
          className={size === 'display' ? `${styles.title} ${styles.display}` : styles.title}
        >
          {title}
        </h1>
        {lede && <p className={styles.lede}>{lede}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </section>
  );
}
