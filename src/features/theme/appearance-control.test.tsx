import { render, screen, userEvent } from '@/lib/testing-library';
import { useTheme } from '@/lib/next-themes';
import { describe, expect, it, vi } from 'vitest';
import { AppearanceControl } from './appearance-control';
import { THEME_LABELS, THEME_OPTIONS } from './theme-options';

vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

function mockTheme(theme: string | undefined) {
  const setTheme = vi.fn();
  vi.mocked(useTheme).mockReturnValue({ theme, setTheme, themes: [] });
  return setTheme;
}

describe('AppearanceControl', () => {
  it('is a labelled radiogroup', () => {
    mockTheme('system');
    render(<AppearanceControl />);

    expect(screen.getByRole('radiogroup', { name: 'Appearance' })).toBeInTheDocument();
  });

  it('offers every theme option in order', () => {
    mockTheme('system');
    render(<AppearanceControl />);

    expect(screen.getAllByRole('radio').map((radio) => radio.getAttribute('value'))).toEqual([
      ...THEME_OPTIONS,
    ]);
    THEME_OPTIONS.forEach((option) => {
      expect(screen.getByRole('radio', { name: THEME_LABELS[option] })).toBeInTheDocument();
    });
  });

  it.each(THEME_OPTIONS)('checks %s when it is the theme', (option) => {
    mockTheme(option);
    render(<AppearanceControl />);

    expect(screen.getByRole('radio', { name: THEME_LABELS[option] })).toBeChecked();
    expect(
      screen
        .getAllByRole('radio')
        .filter((radio) => radio instanceof HTMLInputElement && radio.checked),
    ).toHaveLength(1);
  });

  it('checks the default while the theme is unresolved', () => {
    mockTheme(undefined);
    render(<AppearanceControl />);

    expect(screen.getByRole('radio', { name: THEME_LABELS.system })).toBeChecked();
  });

  it('sets the theme when a segment is clicked', async () => {
    const user = userEvent.setup();
    const setTheme = mockTheme('system');
    render(<AppearanceControl />);

    await user.click(screen.getByRole('radio', { name: THEME_LABELS.dark }));

    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('moves with the arrow keys', async () => {
    const user = userEvent.setup();
    const setTheme = mockTheme('system');
    render(<AppearanceControl />);

    await user.tab();
    expect(screen.getByRole('radio', { name: THEME_LABELS.system })).toHaveFocus();
    await user.keyboard('{ArrowRight}');

    expect(setTheme).toHaveBeenCalledWith('light');
    expect(screen.getByRole('radio', { name: THEME_LABELS.light })).toHaveFocus();
  });

  it('wraps from the first option back to the last', async () => {
    const user = userEvent.setup();
    const setTheme = mockTheme('system');
    render(<AppearanceControl />);

    await user.tab();
    await user.keyboard('{ArrowLeft}');

    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('is a single tab stop', async () => {
    const user = userEvent.setup();
    mockTheme('light');
    render(
      <>
        <AppearanceControl />
        <button type="button">After</button>
      </>,
    );

    await user.tab();
    expect(screen.getByRole('radio', { name: THEME_LABELS.light })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  describe('labelled', () => {
    it('shows each option name as visible text', () => {
      mockTheme('light');
      render(<AppearanceControl labelled />);

      THEME_OPTIONS.forEach((option) => {
        expect(screen.getByText(THEME_LABELS[option])).not.toHaveClass('sr-only');
      });
    });

    it('names the group by the given label id', () => {
      mockTheme('light');
      render(
        <>
          <span id="appearance-label">Appearance</span>
          <AppearanceControl labelled labelId="appearance-label" name="appearance-menu" />
        </>,
      );

      expect(screen.getByRole('radiogroup', { name: 'Appearance' })).toBeInTheDocument();
      expect(screen.getByRole('radio', { name: 'Dark' })).toHaveAttribute(
        'name',
        'appearance-menu',
      );
    });
  });
});
