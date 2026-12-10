import { render, screen, userEvent } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { posts, skills } from './command-palette.test-utils';
import { PaletteDialog } from './palette-dialog';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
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

  it('asks to close on a backdrop click', async () => {
    const user = userEvent.setup();
    const { onOpenChange } = renderDialog(true);
    await user.click(getDialog());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
