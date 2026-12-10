'use client';
import { useState } from 'react';
import type { Project } from '@/types/project';
import { ProjectCard } from './project-card';
import styles from './project-grid.module.css';
import { PROJECT_FILTERS, type ProjectFilterId } from './projects-catalog';

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [filter, setFilter] = useState<ProjectFilterId>('all');
  const shown = projects.filter((project) => filter === 'all' || project.topic === filter);

  return (
    <section aria-labelledby="all-projects" className={styles.section}>
      <h2 id="all-projects" className="sr-only">
        All projects
      </h2>
      <div className={styles.bar}>
        <div role="group" aria-label="Filter projects" className={styles.chips}>
          {PROJECT_FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              className={styles.chip}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <span aria-live="polite" className={styles.count}>
          {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <ul className={styles.grid}>
        {shown.map((project) => (
          <li key={project.name} className={styles.item}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
