import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { ANY_AGENT, HERO_AGENTS, installOptions } from './install-options';
import { SKILLS_HEADING, SKILLS_LEDE } from './skills-content';
import { SkillsHero } from './skills-hero';

function renderHero() {
  render(<SkillsHero skillCount={43} agentCount={4} />);
}

describe('SkillsHero', () => {
  it('leads with the page heading', () => {
    renderHero();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(SKILLS_HEADING);
    expect(screen.getByText(SKILLS_LEDE)).toBeInTheDocument();
  });

  it('states the counts from the catalog', () => {
    renderHero();

    expect(screen.getByText('agent-skills · 43 skills · 4 agents')).toBeInTheDocument();
  });

  it('offers install tabs for the hero agents, Claude Code selected first', () => {
    renderHero();

    const claude = installOptions.find((option) => option.agent === HERO_AGENTS[0]);
    expect(screen.getByRole('tablist', { name: 'Install for' })).toBeInTheDocument();
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([...HERO_AGENTS]);
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(HERO_AGENTS[0]);
    expect(screen.getByText(claude?.commands[0] ?? '')).toHaveRole('code');
  });

  it('puts the any-agent option in the hero tabs', () => {
    renderHero();

    expect(screen.getByRole('tab', { name: ANY_AGENT })).toBeInTheDocument();
  });

  it('links to every other install option', () => {
    renderHero();

    expect(screen.getByRole('link', { name: 'More agents' })).toHaveAttribute('href', '#install');
  });
});
