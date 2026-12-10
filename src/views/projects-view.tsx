import { PageFrame, PageTransition } from '@/components';
import { FEATURED_NAMES, FeaturedProjects, ProjectGrid, ProjectsHero } from '@/features/projects';
import type { Project } from '@/types/project';
import styles from './projects-view.module.css';

interface ProjectsViewProps {
  projects: Project[];
}

export function ProjectsView({ projects }: ProjectsViewProps) {
  const others = projects.filter(({ name }) => !FEATURED_NAMES.includes(name));

  return (
    <PageTransition>
      <PageFrame>
        <ProjectsHero />
        <div className={styles.body}>
          <FeaturedProjects projects={projects} />
          <ProjectGrid projects={others} />
        </div>
      </PageFrame>
    </PageTransition>
  );
}
