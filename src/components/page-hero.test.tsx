import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { PageHero } from './page-hero';

describe('PageHero', () => {
  it('renders the title as the page heading', () => {
    render(<PageHero title="Built in the open." />);

    expect(screen.getByRole('heading', { level: 1, name: 'Built in the open.' })).toBeVisible();
  });

  it('labels the section by its heading', () => {
    render(<PageHero title="Built in the open." />);

    expect(screen.getByRole('region', { name: 'Built in the open.' })).toBeInTheDocument();
  });

  it('renders the eyebrow, lede, aside and actions slots', () => {
    render(
      <PageHero
        eyebrow="Open source"
        title="Title"
        lede="Lede text"
        aside={<p>Aside card</p>}
        actions={<a href="#x">Act</a>}
      />,
    );

    expect(screen.getByText('Open source')).toBeInTheDocument();
    expect(screen.getByText('Lede text')).toBeInTheDocument();
    expect(screen.getByText('Aside card')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Act' })).toBeInTheDocument();
  });

  it('uses the given heading id', () => {
    render(<PageHero title="Title" titleId="post-title" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveAttribute('id', 'post-title');
  });

  it('omits empty slots', () => {
    render(<PageHero title="Title" />);

    expect(screen.queryByText('Lede text')).not.toBeInTheDocument();
  });

  it('accepts display size and centred alignment', () => {
    render(<PageHero title="Title" size="display" centered />);

    expect(screen.getByRole('heading', { level: 1 }).className).toMatch(/display/);
    expect(screen.getByRole('region').className).toMatch(/centered/);
  });
});
