import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { installOptions } from './install-options';
import { SkillsHero } from './skills-hero';

function renderHero() {
  render(<SkillsHero skillCount={43} agentCount={4} />);
}

describe('SkillsHero', () => {
  it('leads with the page heading', () => {
    renderHero();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'From a fuzzy idea to a merged PR',
    );
  });

  it('states the counts from the catalog', () => {
    renderHero();

    expect(screen.getByText('agent-skills · 43 skills · 4 agents')).toBeInTheDocument();
  });

  it('offers install tabs and the command of the first agent', () => {
    renderHero();

    expect(screen.getByRole('tablist', { name: 'Install for' })).toBeInTheDocument();
    expect(screen.getByText(installOptions[0]?.commands[0] ?? '')).toHaveRole('code');
    expect(screen.getByRole('button', { name: 'Copy install command' })).toBeInTheDocument();
  });

  it('links to every other install option', () => {
    renderHero();

    expect(screen.getByRole('link', { name: 'More agents' })).toHaveAttribute('href', '#install');
  });
});
