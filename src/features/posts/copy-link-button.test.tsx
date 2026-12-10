import { act, render, screen, userEvent } from '@/lib/testing-library';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CopyLinkButton } from './copy-link-button';

function renderButton() {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  const writeText = vi.fn<(text: string) => Promise<void>>();
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyLinkButton />);
  return { user, writeText, button: screen.getByRole('button', { name: 'Copy link' }) };
}

describe('CopyLinkButton', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a real button', () => {
    const { button } = renderButton();

    expect(button).toBeInTheDocument();
  });

  it('copies the page url and confirms it', async () => {
    const { user, writeText, button } = renderButton();

    await user.click(button);

    expect(writeText).toHaveBeenCalledWith(window.location.href);
    expect(screen.getByRole('status')).toHaveTextContent('Link copied');
    expect(button).toHaveTextContent('Copied');
  });

  it('clears the confirmation after two seconds', async () => {
    const { user, button } = renderButton();

    await user.click(button);
    act(() => vi.advanceTimersByTime(2000));

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(button).toHaveTextContent('Copy link');
  });

  it('confirms nothing when the clipboard rejects', async () => {
    const { user, writeText, button } = renderButton();
    writeText.mockRejectedValue(new Error('denied'));

    await user.click(button);

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
