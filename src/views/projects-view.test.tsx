import { FEATURED_NAMES } from '@/features/projects';
import { render, screen } from '@/lib/testing-library';
import type { Project } from '@/types/project';
import { describe, expect, it } from 'vitest';
import { ProjectsView } from './projects-view';

const make = (name: string): Project => ({
  name,
  description: `${name} description`,
  topic: 'react',
  url: `https://github.com/helderberto/${name}`,
  language: 'TypeScript',
  stars: 1,
  updated: '2026-12-03T17:13:57Z',
});

const projects = [...FEATURED_NAMES, 'use-tgl', 'maximus'].map(make);

describe('ProjectsView', () => {
  it('has one h1 and the featured and all-projects sections in order', () => {
    render(<ProjectsView projects={projects} />);

    expect(
      screen.getAllByRole('heading', { level: 1 }).map((heading) => heading.textContent),
    ).toEqual(['Built in the open.']);
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(['Featured projects', 'All projects']);
  });

  it('lists featured projects once, outside the filterable grid', () => {
    render(<ProjectsView projects={projects} />);

    for (const name of FEATURED_NAMES) {
      expect(screen.getAllByRole('link', { name })).toHaveLength(1);
    }
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('2 projects')).toBeInTheDocument();
  });
});
