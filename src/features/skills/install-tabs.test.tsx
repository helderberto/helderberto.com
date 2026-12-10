import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { InstallTabs } from './install-tabs';
import { installOptions } from './install-options';

const options = installOptions.slice(0, 3);

function setupTabs() {
  const user = userEvent.setup();
  render(<InstallTabs options={options} />);
  return user;
}

describe('InstallTabs', () => {
  it('lists each agent as a tab with the first selected', () => {
    setupTabs();

    expect(screen.getByRole('tablist', { name: 'Install for' })).toBeInTheDocument();
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(
      options.map((option) => option.agent),
    );
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[0]?.agent ?? '');
  });

  it('shows the commands and note of the selected agent', () => {
    setupTabs();

    const [first] = options;
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName(first?.agent ?? '');
    expect(screen.getByText(first?.commands[0] ?? '')).toBeInTheDocument();
    expect(screen.getByText(first?.note ?? '')).toBeInTheDocument();
  });

  it('switches agent when a tab is clicked', async () => {
    const user = setupTabs();
    const claude = options[1];

    await user.click(screen.getByRole('tab', { name: claude?.agent }));

    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(claude?.agent ?? '');
    claude?.commands.forEach((command) => {
      expect(screen.getByText(command)).toBeInTheDocument();
    });
    expect(screen.queryByText(options[0]?.commands[0] ?? '')).not.toBeInTheDocument();
  });

  it('gives every command of an agent its own copy button', async () => {
    const user = setupTabs();

    await user.click(screen.getByRole('tab', { name: options[1]?.agent }));

    expect(screen.getAllByRole('button', { name: /^Copy install command/ })).toHaveLength(
      options[1]?.commands.length ?? 0,
    );
  });

  it('moves between tabs with the arrow keys, wrapping at the ends', async () => {
    const user = setupTabs();

    await user.click(screen.getByRole('tab', { name: options[0]?.agent }));
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[2]?.agent ?? '');
    expect(screen.getByRole('tab', { selected: true })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[0]?.agent ?? '');

    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[2]?.agent ?? '');

    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[0]?.agent ?? '');
  });

  it('keeps only the selected tab in the tab order', () => {
    setupTabs();

    expect(screen.getAllByRole('tab').map((tab) => tab.getAttribute('tabindex'))).toEqual([
      '0',
      '-1',
      '-1',
    ]);
  });

  it('ignores other keys', async () => {
    const user = setupTabs();

    await user.click(screen.getByRole('tab', { name: options[1]?.agent }));
    await user.keyboard('a');

    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(options[1]?.agent ?? '');
  });
});
