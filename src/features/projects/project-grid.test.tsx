import { render, screen, userEvent } from '@/lib/testing-library';
import type { Project } from '@/types/project';
import { describe, expect, it } from 'vitest';
import { ProjectGrid } from './project-grid';
import { PROJECT_FILTERS } from './projects-catalog';

const make = (name: string, topic: Project['topic']): Project => ({
  name,
  description: `${name} description`,
  topic,
  url: `https://github.com/helderberto/${name}`,
  language: 'TypeScript',
  stars: 1,
  updated: '2026-12-03T17:13:57Z',
});

const projects = [make('alpha', 'agents'), make('beta', 'react'), make('gamma', 'react')];

describe('ProjectGrid', () => {
  it('shows every project and a chip per filter, All pressed', () => {
    render(<ProjectGrid projects={projects} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(projects.length);
    expect(screen.getAllByRole('button')).toHaveLength(PROJECT_FILTERS.length);
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('3 projects')).toBeInTheDocument();
  });

  it('groups the chips under a labelled group', () => {
    render(<ProjectGrid projects={projects} />);

    expect(screen.getByRole('group', { name: 'Filter projects' })).toBeInTheDocument();
  });

  it('filters by topic and updates the count', async () => {
    const user = userEvent.setup();
    render(<ProjectGrid projects={projects} />);

    await user.click(screen.getByRole('button', { name: 'React' }));

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByRole('link', { name: 'alpha' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'React' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('2 projects')).toBeInTheDocument();
  });

  it('returns to every project on All', async () => {
    const user = userEvent.setup();
    render(<ProjectGrid projects={projects} />);

    await user.click(screen.getByRole('button', { name: 'Agents' }));
    await user.click(screen.getByRole('button', { name: 'All' }));

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('uses the singular for one project', async () => {
    const user = userEvent.setup();
    render(<ProjectGrid projects={projects} />);

    await user.click(screen.getByRole('button', { name: 'Agents' }));

    expect(screen.getByText('1 project')).toBeInTheDocument();
  });
});
