import { render, screen, userEvent, within } from '@/lib/testing-library';
import { assert, describe, expect, it } from 'vitest';
import { EMPTY_MESSAGE, FILTER_LABEL, FILTER_SHORTCUT, PostsIndex } from './posts-index';

const posts = [
  { slug: 'react', title: 'React Hooks', date: '2024-05-10', excerpt: '' },
  { slug: 'css', title: 'CSS Grid', date: '2023-07-02', excerpt: '' },
  { slug: 'old', title: 'Old React', date: '2023-03-03', excerpt: '' },
];

function renderIndex() {
  const user = userEvent.setup();
  render(<PostsIndex posts={posts} />);
  return { user, input: screen.getByRole('searchbox', { name: FILTER_LABEL }) };
}

describe('PostsIndex', () => {
  it('groups posts under a heading per year, newest first', () => {
    renderIndex();

    const years = screen.getAllByRole('heading', { level: 2 });
    expect(years.map((heading) => heading.textContent)).toEqual(['2024', '2023']);
    const [, older] = screen.getAllByRole('list');
    assert(older);
    expect(within(older).getAllByRole('link')).toHaveLength(2);
  });

  it('shows how many posts each year has and the total', () => {
    renderIndex();

    expect(screen.getByText('2 posts')).toBeInTheDocument();
    expect(screen.getByText('1 post')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('3 posts');
  });

  it('filters titles live, ignoring case', async () => {
    const { user, input } = renderIndex();

    await user.type(input, 'rEaCt');

    expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
      expect.stringContaining('React Hooks'),
      expect.stringContaining('Old React'),
    ]);
    expect(screen.getByRole('status')).toHaveTextContent('2 posts');
  });

  it('shows a message when nothing matches', async () => {
    const { user, input } = renderIndex();

    await user.type(input, 'zzz');

    expect(screen.getByText(EMPTY_MESSAGE)).toBeInTheDocument();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  describe('filter shortcut', () => {
    it('hints the shortcut next to the filter', () => {
      renderIndex();
      expect(screen.getByText(FILTER_SHORTCUT)).toBeInTheDocument();
      expect(screen.queryByText('⌘K')).not.toBeInTheDocument();
    });

    it('focuses the filter when the key is pressed outside a text field', async () => {
      const { user, input } = renderIndex();
      await user.keyboard(FILTER_SHORTCUT);
      expect(input).toHaveFocus();
      expect(input).toHaveValue('');
    });

    it('types the key normally while a text field has focus', async () => {
      const { user, input } = renderIndex();
      await user.click(input);
      await user.keyboard(`a${FILTER_SHORTCUT}b`);
      expect(input).toHaveValue(`a${FILTER_SHORTCUT}b`);
    });

    it('leaves the key alone when a modifier is held', async () => {
      const { user, input } = renderIndex();
      await user.keyboard(`{Control>}${FILTER_SHORTCUT}{/Control}`);
      expect(input).not.toHaveFocus();
    });
  });
});
