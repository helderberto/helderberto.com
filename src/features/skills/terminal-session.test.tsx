import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { TerminalSession } from './terminal-session';

describe('TerminalSession', () => {
  it('captions the session with its source', () => {
    render(<TerminalSession />);

    expect(
      screen.getByRole('figure', { name: 'A session, from docs/workflow.md' }),
    ).toBeInTheDocument();
  });

  it('shows triage handing off to grill, which names the next command', () => {
    render(<TerminalSession />);

    const figure = screen.getByRole('figure');
    expect(figure).toHaveTextContent('You: /hb:triage add dark mode support');
    expect(figure).toHaveTextContent(
      'AI: L, fuzzy feature → /hb:grill dark mode',
    );
    expect(figure).toHaveTextContent('Next: /hb:to-spec dark-mode');
  });
});
