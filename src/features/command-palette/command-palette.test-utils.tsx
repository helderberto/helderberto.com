import { render, screen, userEvent } from '@/lib/testing-library';
import { CommandPalette } from './command-palette';

export const posts = Array.from({ length: 6 }, (_, index) => ({
  slug: `post-${index + 1}`,
  title: `Post ${index + 1}`,
  date: '2024-01-01',
  excerpt: '',
}));

export const skills = [{ name: 'grill', command: '/hb:grill', href: '/skills#flow-tab-grill' }];

export function renderPalette() {
  const user = userEvent.setup();
  render(<CommandPalette posts={posts} skills={skills} />);
  return { user };
}

export async function findPalette() {
  return {
    dialog: await screen.findByRole<HTMLDialogElement>('dialog', { hidden: true }),
    input: await screen.findByRole('combobox', {
      name: 'Search the site',
      hidden: true,
    }),
  };
}

export async function openPalette() {
  const { user } = renderPalette();
  await user.click(screen.getByRole('button', { name: /^Search (⌘|Ctrl) K$/ }));
  const palette = await findPalette();
  await user.click(palette.input);
  return { user, ...palette };
}

export function optionLabels() {
  return screen.getAllByRole('option').map((option) => option.textContent);
}

export function selectedOption() {
  return screen.getByRole('option', { selected: true });
}
