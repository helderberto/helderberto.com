import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { InlineCode } from './inline-code';

describe('InlineCode', () => {
  it('renders backticked spans as code', () => {
    render(
      <p>
        <InlineCode text="Run `tdd` then `check` now" />
      </p>,
    );

    expect(screen.getByRole('paragraph')).toHaveTextContent(
      'Run tdd then check now',
    );
    expect(screen.getAllByRole('code').map((code) => code.textContent)).toEqual(
      ['tdd', 'check'],
    );
  });

  it('leaves text without backticks as plain text', () => {
    render(
      <p>
        <InlineCode text="Plain words" />
      </p>,
    );

    expect(screen.queryByRole('code')).not.toBeInTheDocument();
    expect(screen.getByText('Plain words')).toBeInTheDocument();
  });
});
