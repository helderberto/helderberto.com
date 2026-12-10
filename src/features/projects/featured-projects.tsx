import type { Project } from '@/types/project';
import { FeaturedCard } from './featured-card';
import styles from './featured-projects.module.css';
import { GrovePanel } from './grove-panel';
import { FEATURED_NAMES } from './projects-catalog';
import { SandwrightPanel } from './sandwright-panel';

const PANELS: Record<string, React.ReactNode> = {
  sandwright: <SandwrightPanel />,
  grove: <GrovePanel />,
};

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const featured = FEATURED_NAMES.map((name) => projects.find((project) => project.name === name));

  return (
    <section aria-labelledby="featured-projects" className={styles.section}>
      <h2 id="featured-projects" className="sr-only">
        Featured projects
      </h2>
      {featured.map(
        (project) =>
          project && (
            <FeaturedCard key={project.name} project={project} panel={PANELS[project.name]} />
          ),
      )}
    </section>
  );
}
