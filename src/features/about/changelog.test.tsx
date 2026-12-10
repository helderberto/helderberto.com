import { render, screen, within } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { releases } from './career';
import { Changelog } from './changelog';

describe('Changelog', () => {
  it('renders a section heading and one version heading per release, newest first', () => {
    render(<Changelog releases={releases} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Changelog.' })).toBeInTheDocument();
    const versions = screen.getAllByRole('heading', { level: 3 });
    expect(versions.map((heading) => heading.textContent)).toEqual(
      releases.map((release) => `${release.version} ${release.name}`),
    );
  });

  it('labels the list as the career changelog', () => {
    render(<Changelog releases={releases} />);

    expect(
      screen.getByRole('list', { name: 'Career changelog, newest first' }),
    ).toBeInTheDocument();
  });

  it('shows range and companies for each release', () => {
    render(<Changelog releases={releases} />);

    const list = screen.getByRole('list', { name: 'Career changelog, newest first' });
    for (const release of releases) {
      expect(within(list).getByText(release.range)).toBeInTheDocument();
      expect(within(list).getByText(release.companies.join(' · '))).toBeInTheDocument();
    }
  });

  it('lists every change under its release', () => {
    render(<Changelog releases={releases} />);

    for (const release of releases) {
      const changes = screen.getByRole('list', { name: `${release.version} changes` });
      expect(within(changes).getAllByRole('listitem')).toHaveLength(release.changes.length);
      for (const change of release.changes) {
        expect(within(changes).getByText(change)).toBeInTheDocument();
      }
    }
  });
});
