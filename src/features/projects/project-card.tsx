import type { Project } from '@/types/project';
import { formatDownloads } from './format-downloads';
import { formatUpdated } from './format-updated';
import { languageColor } from './language-color';
import styles from './project-card.module.css';
import { StarIcon } from './star-icon';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { name, description, url, language, stars, updated, downloads } = project;

  return (
    <article className={styles.card}>
      <h3 className={styles.name}>
        <a href={url} className={styles.link}>
          {name}
        </a>
      </h3>
      <p className={styles.description}>{description}</p>
      <p className={styles.meta}>
        <span className={styles.language}>
          <span
            className={styles.dot}
            style={{ background: languageColor(language) }}
            aria-hidden="true"
          />
          {language}
        </span>
        <span className={styles.stars}>
          <span className="sr-only">Stars:</span>
          <StarIcon />
          {stars}
        </span>
        {downloads !== null && (
          <span className={styles.downloads}>
            <span className="sr-only">Downloads per month:</span>
            {formatDownloads(downloads)}
          </span>
        )}
        <span className={styles.updated}>
          <span className="sr-only">Updated:</span>
          <time dateTime={updated}>{formatUpdated(updated)}</time>
        </span>
      </p>
    </article>
  );
}
