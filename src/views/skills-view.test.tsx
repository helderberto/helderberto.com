import { getSkillsCatalog, getSkillsDiagrams } from '@/features/skills';
import { render, screen, userEvent, within } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { SkillsView } from './skills-view';

function renderView() {
  render(<SkillsView catalog={getSkillsCatalog()} diagrams={getSkillsDiagrams()} />);
}

describe('SkillsView', () => {
  it('runs its sections in heading order', () => {
    renderView();

    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'The main flow, step by step.',
      'Where the flow fans out',
      'Install',
      'The other 35 skills',
      'Start with one command',
    ]);
  });

  it('leaves the eight flow steps out of the catalog grid', () => {
    renderView();

    expect(screen.queryByRole('link', { name: 'build' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'to-release' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('tablist', { name: 'Main flow' })).getAllByRole('tab'),
    ).toHaveLength(8);
  });

  it('offers the same install command in the hero and the close', () => {
    renderView();

    expect(screen.getAllByRole('button', { name: 'Copy install command' })).toHaveLength(2);
  });

  it('lights the catalog skills the selected flow step pulls in', async () => {
    const user = userEvent.setup();
    renderView();
    const link = () =>
      within(screen.getByRole('region', { name: /^The other/ })).getByRole('link', {
        name: /^check(,|$)/,
      });
    expect(link()).toHaveAccessibleName('check');

    await user.click(
      within(screen.getByRole('tablist', { name: 'Main flow' })).getByRole('tab', {
        name: /build/,
      }),
    );

    expect(link()).toHaveAccessibleName('check, used by the selected step');
  });
});
