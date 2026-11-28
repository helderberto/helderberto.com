import { getSkillsCatalog, getSkillsDiagrams } from '@/features/skills';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { SkillsView } from './skills-view';

function renderView() {
  render(
    <SkillsView catalog={getSkillsCatalog()} diagrams={getSkillsDiagrams()} />,
  );
}

describe('SkillsView', () => {
  it('runs its sections in heading order', () => {
    renderView();

    expect(
      screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      'Walk the flow',
      'Where the flow fans out',
      'Install',
      'The other 35 skills',
      'Start with one command',
    ]);
  });

  it('leaves the eight flow steps out of the catalog grid', () => {
    renderView();

    expect(
      screen.queryByRole('link', { name: 'build' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'to-release' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('offers the same install command in the hero and the close', () => {
    renderView();

    expect(
      screen.getAllByRole('button', { name: 'Copy install command' }),
    ).toHaveLength(2);
  });
});
