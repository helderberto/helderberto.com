import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { CAREER_AGENTS_LABEL, CAREER_COMPANIES, CAREER_TITLE } from './career-data';
import { CareerGraph } from './career-graph';

describe('CareerGraph', () => {
  it('titles the section with a heading', () => {
    render(<CareerGraph />);

    expect(screen.getByRole('heading', { level: 2, name: CAREER_TITLE })).toBeInTheDocument();
  });

  it('describes the whole career for assistive tech', () => {
    render(<CareerGraph />);

    expect(
      screen.getByRole('img', { name: /full-stack until 2015.*agents branch from 2025/i }),
    ).toBeInTheDocument();
  });

  it('names every company on the graph', () => {
    render(<CareerGraph />);

    for (const { name } of CAREER_COMPANIES) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
  });

  it('labels the agents branch with the tools behind it', () => {
    render(<CareerGraph />);

    expect(screen.getByText(CAREER_AGENTS_LABEL)).toBeInTheDocument();
    expect(CAREER_AGENTS_LABEL).toBe('Claude Code · agent-skills · sandwright');
  });

  it('marks the start and the end year', () => {
    render(<CareerGraph />);

    expect(screen.getByText('2011')).toBeInTheDocument();
    expect(screen.getByText('2026')).toBeInTheDocument();
  });

  it('keeps a scrollable region on narrow screens', () => {
    render(<CareerGraph />);

    expect(screen.getByRole('region', { name: /career graph/i })).toHaveAttribute('tabindex', '0');
  });
});
