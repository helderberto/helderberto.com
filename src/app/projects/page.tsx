import { getProjects } from '@/features/projects';
import { ProjectsView } from '@/views/projects-view';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Open source by Helder Berto: tools for coding agents, React hooks, and the configs every project of his runs on.',
  alternates: {
    canonical: '/projects',
  },
};

export default async function ProjectsPage() {
  return <ProjectsView projects={await getProjects()} />;
}
