import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { PostRow } from './post-row';

const post = { slug: 'hello', title: 'Hello World', date: '2024-03-04', excerpt: '' };

describe('PostRow', () => {
  it('links the title to the post', () => {
    render(<PostRow post={post} />);

    expect(screen.getByRole('link', { name: /Hello World/ })).toHaveAttribute(
      'href',
      '/posts/hello',
    );
  });

  it('shows the month and day as a time element', () => {
    render(<PostRow post={post} />);

    const time = screen.getByText('Mar 04');
    expect(time).toHaveAttribute('datetime', '2024-03-04');
  });
});
