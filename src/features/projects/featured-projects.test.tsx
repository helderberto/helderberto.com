import { render, screen } from '@/lib/testing-library';
import type { Project } from '@/types/project';
import { describe, expect, it } from 'vitest';
import { FeaturedProjects } from './featured-projects';
import { GROVE_SESSIONS, SANDWRIGHT_COMMAND, SANDWRIGHT_LANES } from './illustrative-data';

const make = ({
  name,
  language,
  stars,
}: Pick<Project, 'name' | 'language' | 'stars'>): Project => ({
  name,
  description: `${name} description`,
  topic: 'agents',
  url: `https://github.com/helderberto/${name}`,
  language,
  stars,
  updated: '2026-12-03T17:13:57Z',
});

const projects = [
  make({ name: 'sandwright', language: 'TypeScript', stars: 7 }),
  make({ name: 'grove', language: 'Go', stars: 3 }),
];

describe('FeaturedProjects', () => {
  it('links both featured projects to their repos', () => {
    render(<FeaturedProjects projects={projects} />);

    for (const { name, url } of projects) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', url);
    }
  });

  it('labels each with language and stars', () => {
    render(<FeaturedProjects projects={projects} />);

    expect(screen.getByText('Featured · TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Featured · Go')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('shows the illustrative sandwright lanes and grove sessions', () => {
    render(<FeaturedProjects projects={projects} />);

    expect(screen.getByText(SANDWRIGHT_COMMAND, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(SANDWRIGHT_LANES[0]?.label as string)).toBeInTheDocument();
    expect(screen.getByText(GROVE_SESSIONS[0]?.label as string)).toBeInTheDocument();
  });

  it('marks the panels as illustrative', () => {
    render(<FeaturedProjects projects={projects} />);

    expect(screen.getAllByText('Illustrative example')).toHaveLength(2);
  });

  it('renders nothing for a missing featured project', () => {
    render(<FeaturedProjects projects={[projects[0] as Project]} />);

    expect(screen.queryByRole('link', { name: 'grove' })).not.toBeInTheDocument();
  });
});
