import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { posts, skills } from './command-palette.test-utils';
import { PaletteDialog } from './palette-dialog';

const route = vi.hoisted(() => ({ pathname: '/' }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => route.pathname,
}));
vi.mock('next-themes', () => ({
  useTheme: () => ({ setTheme: vi.fn(), themes: [] }),
}));

const renderDialog = (open: boolean) => {
  const onOpenChange = vi.fn();
  const view = render(
    <PaletteDialog posts={posts} skills={skills} open={open} onOpenChange={onOpenChange} />,
  );
  return { onOpenChange, ...view };
};

const getDialog = () => screen.getByRole<HTMLDialogElement>('dialog', { hidden: true });

describe('PaletteDialog', () => {
  it('shows modally when it mounts open', () => {
    renderDialog(true);
    expect(getDialog()).toHaveAttribute('open');
  });

  it('stays closed when it mounts closed', () => {
    renderDialog(false);
    expect(getDialog()).not.toHaveAttribute('open');
  });

  it('follows the open prop', () => {
    const { rerender, onOpenChange } = renderDialog(true);
    rerender(
      <PaletteDialog posts={posts} skills={skills} open={false} onOpenChange={onOpenChange} />,
    );
    expect(getDialog()).not.toHaveAttribute('open');
  });

  it('moves focus to the page heading after choosing a page', async () => {
    document.body.insertAdjacentHTML('beforeend', '<main id="main"><h1>Projects</h1></main>');
    const user = userEvent.setup();
    const { rerender, onOpenChange } = renderDialog(true);
    await user.type(screen.getByRole('combobox', { name: 'Search the site' }), 'proj{Enter}');

    route.pathname = '/projects';
    rerender(
      <PaletteDialog posts={posts} skills={skills} open={false} onOpenChange={onOpenChange} />,
    );

    expect(document.activeElement).toBe(document.querySelector('h1'));
    document.getElementById('main')?.remove();
    route.pathname = '/';
  });

  it('asks to close on a backdrop click', async () => {
    const user = userEvent.setup();
    const { onOpenChange } = renderDialog(true);
    await user.click(getDialog());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
