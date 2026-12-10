import * as projects from '@/features/projects';
import { render, screen } from '@/lib/testing-library';
import type { Project } from '@/types/project';
import { describe, expect, it, vi } from 'vitest';
import ProjectsPage, { metadata } from './page';

const project: Project = {
  name: 'maximus',
  description: 'Typed helpers.',
  topic: 'tooling',
  url: 'https://github.com/helderberto/maximus',
  language: 'TypeScript',
  stars: 16,
  updated: '2026-12-03T17:13:57Z',
};

describe('ProjectsPage', () => {
  it('renders the projects it loads', async () => {
    vi.spyOn(projects, 'getProjects').mockResolvedValue([project]);

    render(await ProjectsPage());

    expect(
      screen.getByRole('heading', { level: 1, name: 'Built in the open.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: project.name })).toHaveAttribute('href', project.url);
  });

  it('sets the title and canonical url', () => {
    expect(metadata.title).toBe('Projects');
    expect(metadata.alternates?.canonical).toBe('/projects');
  });
});
