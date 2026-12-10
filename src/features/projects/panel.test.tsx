import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { GrovePanel } from './grove-panel';
import {
  GROVE_QUERY,
  GROVE_SESSIONS,
  SANDWRIGHT_COMMAND,
  SANDWRIGHT_LANES,
} from './illustrative-data';
import { SandwrightPanel } from './sandwright-panel';

describe('SandwrightPanel', () => {
  it('shows the command and one lane per issue', () => {
    render(<SandwrightPanel />);

    expect(screen.getByText(SANDWRIGHT_COMMAND, { exact: false })).toBeInTheDocument();
    for (const { label, status } of SANDWRIGHT_LANES) {
      expect(screen.getByText(label)).toBeInTheDocument();
      expect(screen.getByText(status)).toBeInTheDocument();
    }
  });

  it('scrolls the command in a keyboard-reachable region', () => {
    render(<SandwrightPanel />);

    expect(screen.getByRole('region', { name: /sandwright command/i })).toHaveAttribute(
      'tabindex',
      '0',
    );
  });

  it('is labelled illustrative', () => {
    render(<SandwrightPanel />);

    expect(screen.getByText('Illustrative example')).toBeInTheDocument();
  });
});

describe('GrovePanel', () => {
  it('shows the query and every session', () => {
    render(<GrovePanel />);

    expect(screen.getByText(GROVE_QUERY)).toBeInTheDocument();
    for (const { label, age } of GROVE_SESSIONS) {
      expect(screen.getByText(label)).toBeInTheDocument();
      expect(screen.getAllByText(age).length).toBeGreaterThan(0);
    }
  });

  it('is labelled illustrative', () => {
    render(<GrovePanel />);

    expect(screen.getByText('Illustrative example')).toBeInTheDocument();
  });
});
