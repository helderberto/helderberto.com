import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { flowSteps } from './flow-steps';
import { FlowSelectionProvider, useFlowSelection } from './flow-selection';

function Probe() {
  const { step, select } = useFlowSelection();
  return (
    <button type="button" onClick={() => select('review')}>
      {step.name}
    </button>
  );
}

describe('FlowSelectionProvider', () => {
  it('starts on the first step', () => {
    render(
      <FlowSelectionProvider>
        <Probe />
      </FlowSelectionProvider>,
    );

    expect(screen.getByRole('button')).toHaveTextContent(flowSteps[0]?.name ?? '');
  });

  it('shares a selection with every consumer', async () => {
    const user = userEvent.setup();
    render(
      <FlowSelectionProvider>
        <Probe />
        <Probe />
      </FlowSelectionProvider>,
    );

    await user.click(screen.getAllByRole('button')[0] as HTMLElement);

    screen.getAllByRole('button').forEach((button) => expect(button).toHaveTextContent('review'));
  });

  it('throws without a provider', () => {
    expect(() => render(<Probe />)).toThrow();
  });
});
