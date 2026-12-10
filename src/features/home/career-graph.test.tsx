import { REVEAL_ATTRIBUTE } from '@/hooks/use-reveal-once';
import { act, render, screen, userEvent, within } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { CAREER_AGENTS_LABEL, CAREER_COMPANIES, CAREER_DOTS, CAREER_TITLE } from './career-data';
import { CareerGraph } from './career-graph';

const desktop = () => within(screen.getByRole('region', { name: /career graph/i }));

describe('CareerGraph', () => {
  it('titles the section with a heading', () => {
    render(<CareerGraph />);

    expect(screen.getByRole('heading', { level: 2, name: CAREER_TITLE })).toBeInTheDocument();
  });

  it('describes the whole career for assistive tech', () => {
    render(<CareerGraph />);

    expect(
      screen.getAllByRole('img', { name: /full-stack until 2015.*agents branch from 2025/i }),
    ).toHaveLength(2);
  });

  it('names every company on the graph', () => {
    render(<CareerGraph />);

    for (const { name } of CAREER_COMPANIES) {
      expect(desktop().getByText(name)).toBeInTheDocument();
    }
  });

  it('labels the agents branch with the tools behind it', () => {
    render(<CareerGraph />);

    expect(desktop().getByText(CAREER_AGENTS_LABEL)).toBeInTheDocument();
    expect(CAREER_AGENTS_LABEL).toBe('Claude Code · agent-skills · sandwright');
  });

  it('marks the start and the end year', () => {
    render(<CareerGraph />);

    expect(desktop().getByText('2011')).toBeInTheDocument();
    expect(desktop().getByText('2026')).toBeInTheDocument();
  });

  it('keeps a scrollable region on narrow screens', () => {
    render(<CareerGraph />);

    expect(screen.getByRole('region', { name: /career graph/i })).toHaveAttribute('tabindex', '0');
  });

  it('also renders the vertical graph for phones, with the same commits', () => {
    render(<CareerGraph />);

    expect(screen.getAllByText(CAREER_AGENTS_LABEL)).toHaveLength(2);
    expect(screen.getAllByRole('img', { name: 'FARFETCH' })).toHaveLength(2);
  });

  describe('commit highlight', () => {
    it('highlights the label of a hovered commit and clears it on leave', async () => {
      const user = userEvent.setup();
      render(<CareerGraph />);

      await user.hover(desktop().getByRole('img', { name: 'FARFETCH' }));
      expect(desktop().getByText('FARFETCH')).toHaveAttribute('data-active', 'true');
      expect(desktop().getByText('PagerDuty')).not.toHaveAttribute('data-active');

      await user.unhover(desktop().getByRole('img', { name: 'FARFETCH' }));
      expect(desktop().getByText('FARFETCH')).not.toHaveAttribute('data-active');
    });

    it('highlights the label of a focused commit and clears it on blur', () => {
      render(<CareerGraph />);
      const commit = desktop().getByRole('img', { name: 'D3' });

      act(() => commit.focus());
      expect(desktop().getByText('D3')).toHaveAttribute('data-active', 'true');

      act(() => commit.blur());
      expect(desktop().getByText('D3')).not.toHaveAttribute('data-active');
    });

    it('makes every labelled commit focusable', () => {
      render(<CareerGraph />);

      for (const { label } of CAREER_DOTS.filter((dot) => dot.label)) {
        expect(desktop().getByRole('img', { name: label })).toHaveAttribute('tabindex', '0');
      }
    });
  });

  describe('draw-in', () => {
    it('arms the graph for its first scroll into view', () => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          observe = vi.fn();
          disconnect = vi.fn();
        },
      );
      render(<CareerGraph />);

      expect(desktop().getByRole('img', { name: /full-stack until 2015/i })).toHaveAttribute(
        REVEAL_ATTRIBUTE,
        'armed',
      );
    });

    it('shows the final state when motion is reduced', () => {
      vi.stubGlobal('matchMedia', () => ({ matches: true }));
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          observe = vi.fn();
          disconnect = vi.fn();
        },
      );
      render(<CareerGraph />);

      expect(desktop().getByRole('img', { name: /full-stack until 2015/i })).not.toHaveAttribute(
        REVEAL_ATTRIBUTE,
      );
    });
  });
});
