import { render, screen } from '@/lib/testing-library';
import { PageTransition } from './page-transition';

describe('PageTransition', () => {
  it('renders its children', () => {
    render(
      <PageTransition>
        <p>Page body</p>
      </PageTransition>,
    );
    expect(screen.getByText('Page body')).toBeInTheDocument();
  });
});
