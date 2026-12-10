import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { ExploreButton } from './explore-button';

const listenForShortcut = () => {
  const events: KeyboardEvent[] = [];
  window.addEventListener('keydown', (event) => events.push(event));
  return events;
};

describe('ExploreButton', () => {
  it('names the action and announces the shortcut', () => {
    render(<ExploreButton />);

    const button = screen.getByRole('button', { name: /explore everything/i });
    expect(button).toHaveAttribute('aria-keyshortcuts', 'Meta+K Control+K');
  });

  it('opens the palette with the Cmd K shortcut on Apple devices', async () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    const events = listenForShortcut();
    const user = userEvent.setup();
    render(<ExploreButton />);

    expect(screen.getByText('⌘ K')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /explore everything/i }));

    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ key: 'k', metaKey: true, ctrlKey: false });
  });

  it('opens the palette with Ctrl K elsewhere', async () => {
    vi.stubGlobal('navigator', { platform: 'Win32' });
    const events = listenForShortcut();
    const user = userEvent.setup();
    render(<ExploreButton />);

    expect(screen.getByText('Ctrl K')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /explore everything/i }));

    expect(events[0]).toMatchObject({ key: 'k', metaKey: false, ctrlKey: true });
  });
});
