import { ANY_AGENT, getSkillsCatalog, getSkillsDiagrams, installOptions } from '@/features/skills';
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

  it('offers the any-agent install command in the close', () => {
    renderView();

    const anyAgent = installOptions.find((option) => option.agent === ANY_AGENT);
    expect(screen.getAllByText(anyAgent?.commands[0] ?? '').length).toBeGreaterThan(0);
    expect(anyAgent?.commands[0]).toBe('npx skills add helderberto/agent-skills');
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
