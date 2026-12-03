import { render, screen, userEvent } from '@/lib/testing-library';
import { assert, describe, expect, it, vi } from 'vitest';
import { OnRampList } from './on-ramp-list';
import { onRamps } from './on-ramps';

function renderList() {
  const onSelectStep = vi.fn();
  render(
    <OnRampList
      onRamps={onRamps}
      stepHref={(name) => `#tab-${name}`}
      onSelectStep={onSelectStep}
    />,
  );
  return onSelectStep;
}

describe('OnRampList', () => {
  it('lists each on-ramp with its command and where it merges', () => {
    renderList();

    expect(screen.getByRole('heading', { level: 3, name: 'On-ramps' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    expect(screen.getByText('/hb:debug')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Merges at retro' })[0]).toHaveAttribute(
      'href',
      '#tab-retro',
    );
  });

  it('selects the step an on-ramp merges at', async () => {
    const user = userEvent.setup();
    const onSelectStep = renderList();

    const [link] = screen.getAllByRole('link', { name: 'Merges at triage' });
    assert(link);
    await user.click(link);

    expect(onSelectStep).toHaveBeenCalledWith('triage');
  });
});
