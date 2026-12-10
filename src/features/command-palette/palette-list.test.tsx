import { render, screen, userEvent, within } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import type { PaletteItem } from './palette-items';
import { PaletteList } from './palette-list';

const items: PaletteItem[] = [
  { id: 'home', group: 'Pages', label: 'Home', icon: 'home', run: vi.fn() },
  { id: 'a', group: 'Posts', label: 'Post A', icon: 'posts', meta: 'Dec 06', run: vi.fn() },
  { id: 'b', group: 'Posts', label: 'Post B', icon: 'posts', run: vi.fn() },
];

function renderList(activeIndex = 0) {
  const onSelect = vi.fn();
  const onActivate = vi.fn();
  render(
    <PaletteList
      items={items}
      activeIndex={activeIndex}
      onSelect={onSelect}
      onActivate={onActivate}
    />,
  );
  return { onSelect, onActivate };
}

describe('PaletteList', () => {
  describe('rendering', () => {
    it('renders a labelled group per heading, inside the listbox', () => {
      renderList();

      const listbox = screen.getByRole('listbox', { name: 'Results' });
      expect(
        within(listbox)
          .getAllByRole('group')
          .map((group) => group.getAttribute('aria-labelledby')),
      ).toHaveLength(2);
      const posts = screen.getByRole('group', { name: 'Posts' });
      expect(within(posts).getAllByRole('option')).toHaveLength(2);
      expect(screen.getByRole('group', { name: 'Pages' })).toBeInTheDocument();
    });

    it('shows the meta text beside its item', () => {
      renderList();

      expect(screen.getByRole('option', { name: /Post A/ })).toHaveTextContent('Dec 06');
    });

    it('marks the active item as selected', () => {
      renderList(2);

      expect(screen.getByRole('option', { selected: true })).toHaveTextContent('Post B');
    });
  });

  describe('user interactions', () => {
    it('selects the clicked item', async () => {
      const user = userEvent.setup();
      const { onSelect } = renderList();

      await user.click(screen.getByRole('option', { name: /Post A/ }));

      expect(onSelect).toHaveBeenCalledWith(items[1]);
    });

    it('selects a focused item with Enter', async () => {
      const user = userEvent.setup();
      const { onSelect } = renderList();

      screen.getByRole('option', { name: 'Post B' }).focus();
      await user.keyboard('{Enter}');

      expect(onSelect).toHaveBeenCalledWith(items[2]);
    });

    it('ignores other keys on a focused item', async () => {
      const user = userEvent.setup();
      const { onSelect } = renderList();

      screen.getByRole('option', { name: 'Post B' }).focus();
      await user.keyboard('a');

      expect(onSelect).not.toHaveBeenCalled();
    });

    it('activates the item under the mouse', async () => {
      const user = userEvent.setup();
      const { onActivate } = renderList();

      await user.hover(screen.getByRole('option', { name: 'Post B' }));

      expect(onActivate).toHaveBeenCalledWith(2);
    });
  });
});
