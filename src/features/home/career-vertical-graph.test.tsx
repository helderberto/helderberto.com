import { REVEAL_ATTRIBUTE } from '@/hooks/use-reveal-once';
import { act, render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import {
  CAREER_AGENTS_LABEL,
  CAREER_COMPANIES,
  CAREER_DESCRIPTION,
  CAREER_DOTS,
} from './career-data';
import { CareerVerticalGraph } from './career-vertical-graph';

describe('CareerVerticalGraph', () => {
  it('describes the whole career for assistive tech', () => {
    render(<CareerVerticalGraph />);

    expect(screen.getByRole('img', { name: CAREER_DESCRIPTION })).toBeInTheDocument();
  });

  it('lists every company and the agents branch', () => {
    render(<CareerVerticalGraph />);

    for (const { name } of CAREER_COMPANIES) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    expect(screen.getByText('monorepo + CI')).toBeInTheDocument();
    expect(screen.getByText(CAREER_AGENTS_LABEL)).toBeInTheDocument();
  });

  it('shows every year marker and branch name', () => {
    render(<CareerVerticalGraph />);

    for (const text of ['2011', '2016', '2021', '2026', 'frontend', 'platform', 'agents']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it('does not scroll inside', () => {
    render(<CareerVerticalGraph />);

    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  it('makes every labelled commit focusable', () => {
    render(<CareerVerticalGraph />);

    for (const { label } of CAREER_DOTS.filter((dot) => dot.label)) {
      expect(screen.getByRole('img', { name: label })).toHaveAttribute('tabindex', '0');
    }
  });

  it('highlights the label of a hovered commit and clears it on leave', async () => {
    const user = userEvent.setup();
    render(<CareerVerticalGraph />);

    await user.hover(screen.getByRole('img', { name: 'FARFETCH' }));
    expect(screen.getByText('FARFETCH')).toHaveAttribute('data-active', 'true');
    expect(screen.getByText('PagerDuty')).not.toHaveAttribute('data-active');

    await user.unhover(screen.getByRole('img', { name: 'FARFETCH' }));
    expect(screen.getByText('FARFETCH')).not.toHaveAttribute('data-active');
  });

  it('highlights the label of a focused commit and clears it on blur', () => {
    render(<CareerVerticalGraph />);
    const commit = screen.getByRole('img', { name: 'D3' });

    act(() => commit.focus());
    expect(screen.getByText('D3')).toHaveAttribute('data-active', 'true');

    act(() => commit.blur());
    expect(screen.getByText('D3')).not.toHaveAttribute('data-active');
  });

  it('arms the graph for its draw-in, and not under reduced motion', () => {
    const observer = class {
      observe = vi.fn();
      disconnect = vi.fn();
    };
    vi.stubGlobal('IntersectionObserver', observer);
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const { unmount } = render(<CareerVerticalGraph />);
    expect(screen.getByRole('img', { name: CAREER_DESCRIPTION })).toHaveAttribute(
      REVEAL_ATTRIBUTE,
      'armed',
    );
    unmount();

    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    render(<CareerVerticalGraph />);
    expect(screen.getByRole('img', { name: CAREER_DESCRIPTION })).not.toHaveAttribute(
      REVEAL_ATTRIBUTE,
    );
  });
});
