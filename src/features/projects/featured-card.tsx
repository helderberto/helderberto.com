import type { Project } from '@/types/project';
import styles from './featured-card.module.css';
import { StarIcon } from './star-icon';

interface FeaturedCardProps {
  project: Project;
  panel: React.ReactNode;
}

export function FeaturedCard({ project, panel }: FeaturedCardProps) {
  const { name, description, url, language, stars } = project;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>Featured · {language}</span>
        <span className={styles.stars}>
          <span className="sr-only">Stars:</span>
          <StarIcon />
          {stars}
        </span>
      </div>
      <h3 className={styles.name}>
        <a href={url} className={styles.link}>
          {name}
        </a>
      </h3>
      <p className={styles.description}>{description}</p>
      {panel}
    </article>
  );
}
