import { render, screen } from '@/lib/testing-library';
import type { Project } from '@/types/project';
import { formatUpdated } from './format-updated';
import { ProjectCard } from './project-card';

const project: Project = {
  name: 'maximus',
  description: 'Typed helpers.',
  topic: 'tooling',
  url: 'https://github.com/helderberto/maximus',
  language: 'TypeScript',
  stars: 16,
  updated: '2026-12-03T17:13:57Z',
  downloads: null,
};

describe('ProjectCard', () => {
  it('links the name to the repo', () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole('link', { name: project.name })).toHaveAttribute('href', project.url);
  });

  it('shows description, language, stars and updated date', () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText(project.description)).toBeInTheDocument();
    expect(screen.getByText(project.language)).toBeInTheDocument();
    expect(screen.getByText(String(project.stars))).toBeInTheDocument();
    expect(screen.getByText(formatUpdated(project.updated))).toHaveAttribute(
      'datetime',
      project.updated,
    );
  });

  it('shows monthly downloads when present', () => {
    render(<ProjectCard project={{ ...project, downloads: 1_312_143 }} />);

    expect(screen.getByText('Downloads per month:')).toBeInTheDocument();
    expect(screen.getByText('1.3M/mo')).toBeInTheDocument();
  });

  it('shows no downloads when absent', () => {
    render(<ProjectCard project={project} />);

    expect(screen.queryByText('Downloads per month:')).not.toBeInTheDocument();
  });

  it('labels the numbers for screen readers', () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText('Stars:')).toBeInTheDocument();
    expect(screen.getByText('Updated:')).toBeInTheDocument();
  });
});
