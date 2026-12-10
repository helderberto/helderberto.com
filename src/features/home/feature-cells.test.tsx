import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { FeatureCells } from './feature-cells';
import { FEATURES } from './home-content';

describe('FeatureCells', () => {
  it('shows one headed cell per feature', () => {
    render(<FeatureCells />);

    for (const { title, text } of FEATURES) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it('labels each cell with its topic', () => {
    render(<FeatureCells />);

    for (const { label } of FEATURES) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });
});
