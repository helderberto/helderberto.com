import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { HERO_HEADLINE, HERO_LEDE } from './home-content';
import { Hero } from './hero';

const post = { slug: 'steer-agents', title: 'Steer your agents', date: '2025-12-06', excerpt: '' };

describe('Hero', () => {
  it('leads with the headline and lede', () => {
    render(<Hero latestPost={post} />);

    expect(screen.getByRole('heading', { level: 1, name: HERO_HEADLINE })).toBeInTheDocument();
    expect(screen.getByText(HERO_LEDE)).toBeInTheDocument();
  });

  it('links to the latest post', () => {
    render(<Hero latestPost={post} />);

    expect(screen.getByRole('link', { name: /steer your agents/i })).toHaveAttribute(
      'href',
      '/posts/steer-agents',
    );
  });

  it('jumps to the writing list', () => {
    render(<Hero latestPost={post} />);

    expect(screen.getByRole('link', { name: 'Read the writing' })).toHaveAttribute(
      'href',
      '#writing',
    );
  });

  it('offers the command palette', () => {
    render(<Hero latestPost={post} />);

    expect(screen.getByRole('button', { name: /explore everything/i })).toBeInTheDocument();
  });

  it('omits the new post pill without posts', () => {
    render(<Hero />);

    expect(screen.queryByRole('link', { name: /new post/i })).not.toBeInTheDocument();
  });
});
