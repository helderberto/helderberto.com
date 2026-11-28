import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { InstallList } from './install-list';
import { installOptions } from './install-options';

describe('InstallList', () => {
  it('lists each agent with its exact install commands', () => {
    render(<InstallList options={installOptions} />);

    expect(screen.getAllByRole('term')).toHaveLength(9);
    expect(screen.getAllByRole('term')[1]).toHaveTextContent('Claude Code');
    expect(screen.getAllByRole('definition')[1]).toHaveTextContent(
      '/plugin marketplace add helderberto/agent-skills /plugin install hb@helderberto-skills',
    );
  });

  it('links agents to their setup guide', () => {
    render(<InstallList options={installOptions} />);

    expect(
      screen.getByRole('link', { name: 'Read the Codex setup guide' }),
    ).toHaveAttribute(
      'href',
      'https://github.com/helderberto/agent-skills/blob/main/docs/codex-setup.md',
    );
  });

  it('shows only the note for an agent without a command', () => {
    render(
      <InstallList
        options={[{ agent: 'Manual', commands: [], note: 'Copy the files.' }]}
      />,
    );

    expect(screen.queryByRole('code')).not.toBeInTheDocument();
    expect(screen.getByText('Copy the files.')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
