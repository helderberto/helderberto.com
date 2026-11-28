import { act, render, screen } from '@/lib/testing-library';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { useFindablePanels } from './use-findable-panels';

function Panels() {
  const [selected, setSelected] = useState(0);
  const panels = useFindablePanels({ selected, onFind: setSelected });
  return ['one', 'two'].map((name, index) => (
    <section
      key={name}
      aria-label={name}
      ref={(node) => {
        panels.current[index] = node;
      }}
      hidden={index !== selected}
    />
  ));
}

const panel = (name: string) => screen.getByLabelText(name);

describe('useFindablePanels', () => {
  it('hides unselected panels until found', () => {
    render(<Panels />);

    expect(panel('one')).not.toHaveAttribute('hidden');
    expect(panel('two')).toHaveAttribute('hidden', 'until-found');
  });

  it('selects the panel find in page reveals', () => {
    render(<Panels />);

    act(() => {
      panel('two').dispatchEvent(new Event('beforematch'));
    });

    expect(panel('one')).toHaveAttribute('hidden', 'until-found');
    expect(panel('two')).not.toHaveAttribute('hidden');
  });
});
