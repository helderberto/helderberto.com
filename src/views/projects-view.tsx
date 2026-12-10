import { PageTransition } from '@/components';
import { FEATURED_NAMES, FeaturedProjects, ProjectGrid, ProjectsHero } from '@/features/projects';
import type { Project } from '@/types/project';

interface ProjectsViewProps {
  projects: Project[];
}

export function ProjectsView({ projects }: ProjectsViewProps) {
  const others = projects.filter(({ name }) => !FEATURED_NAMES.includes(name));

  return (
    <PageTransition>
      <ProjectsHero />
      <FeaturedProjects projects={projects} />
      <ProjectGrid projects={others} />
    </PageTransition>
  );
}
