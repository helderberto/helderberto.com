import { render, screen } from '@/lib/testing-library';
import Resume from './page';

describe('Resume', () => {
  it('renders the resume', () => {
    render(<Resume />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Helder Burato Berto' }),
    ).toBeInTheDocument();
  });
});
