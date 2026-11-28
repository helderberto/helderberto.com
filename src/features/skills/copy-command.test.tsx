import { act, render, screen, userEvent } from '@/lib/testing-library';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CopyCommand } from './copy-command';

const command = 'npx skills add helderberto/agent-skills';

function renderCommand(writeText = vi.fn<(text: string) => Promise<void>>()) {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyCommand command={command} label="install command" />);
  return {
    user,
    writeText,
    button: screen.getByRole('button', { name: 'Copy install command' }),
    status: screen.getByRole('status'),
  };
}

describe('CopyCommand', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the command', () => {
    renderCommand();
    expect(screen.getByRole('code')).toHaveTextContent(command);
  });

  it('copies the command and announces it', async () => {
    const { user, writeText, button, status } = renderCommand();
    await user.click(button);
    expect(writeText).toHaveBeenCalledWith(command);
    expect(status).toHaveTextContent('Copied');
    expect(button).toHaveTextContent('Copied');
  });

  it('resets after two seconds', async () => {
    const { user, button, status } = renderCommand();
    await user.click(button);
    act(() => vi.advanceTimersByTime(2000));
    expect(status).toBeEmptyDOMElement();
    expect(button).toHaveTextContent('Copy');
  });

  it('announces nothing when the clipboard refuses', async () => {
    const writeText = vi
      .fn<(text: string) => Promise<void>>()
      .mockRejectedValue(new Error('denied'));
    const { user, button, status } = renderCommand(writeText);
    await user.click(button);
    expect(status).toBeEmptyDOMElement();
  });
});
