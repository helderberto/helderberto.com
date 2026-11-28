import { render, screen, within } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { FlowPanel } from './flow-panel';
import { flowSteps, type FlowStep } from './flow-steps';

const build = flowSteps.find((step) => step.name === 'build') as FlowStep;

describe('FlowPanel', () => {
  it('names the command and what it does', () => {
    render(<FlowPanel step={build} />);

    expect(
      screen.getByRole('heading', { level: 3, name: '/hb:build' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^Implements the next unblocked ticket test-first, at/),
    ).toBeInTheDocument();
    expect(
      screen.getByText('/hb:build [spec-ref | @tickets-file] [--all]'),
    ).toBeInTheDocument();
  });

  it('links each skill it pulls in to its catalog entry', () => {
    render(<FlowPanel step={build} />);

    const pulls = within(screen.getByRole('list')).getAllByRole('link');
    expect(pulls.map((link) => link.getAttribute('href'))).toEqual([
      '#tdd',
      '#check',
      '#commit',
    ]);
  });

  it('shows its Next line and the walkthrough excerpt', () => {
    render(<FlowPanel step={build} />);

    expect(screen.getByText(/for Ticket N\+1/)).toHaveTextContent(
      'Next: /hb:build <slug> for Ticket N+1, or /hb:review once every ticket is done.',
    );
    expect(
      screen.getByRole('figure', { name: 'docs/workflow.md' }),
    ).toHaveTextContent('You: /hb:build dark-mode');
  });

  it('says so when a step pulls in no other skill', () => {
    render(<FlowPanel step={{ ...build, pulls: [] }} />);

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(screen.getByText('No other skills')).toBeInTheDocument();
  });
});
