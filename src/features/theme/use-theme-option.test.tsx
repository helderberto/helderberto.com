import { renderHook, act } from '@/lib/testing-library';
import { useTheme } from '@/lib/next-themes';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_THEME } from './theme-options';
import { useThemeOption } from './use-theme-option';

vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

function mockTheme(theme: string | undefined) {
  const setTheme = vi.fn();
  vi.mocked(useTheme).mockReturnValue({ theme, setTheme, themes: [] });
  return setTheme;
}

function ServerProbe() {
  return <p>{useThemeOption().theme}</p>;
}

describe('useThemeOption', () => {
  it('returns the stored theme', () => {
    mockTheme('dark');
    const { result } = renderHook(() => useThemeOption());

    expect(result.current.theme).toBe('dark');
  });

  it('falls back to the default for an unknown theme', () => {
    mockTheme('sepia');
    const { result } = renderHook(() => useThemeOption());

    expect(result.current.theme).toBe(DEFAULT_THEME);
  });

  it('falls back to the default before the theme resolves', () => {
    mockTheme(undefined);
    const { result } = renderHook(() => useThemeOption());

    expect(result.current.theme).toBe(DEFAULT_THEME);
  });

  it('renders the default on the server to avoid hydration mismatch', () => {
    mockTheme('dark');

    expect(renderToString(<ServerProbe />)).toContain(DEFAULT_THEME);
  });

  it('sets the theme', () => {
    const setTheme = mockTheme('system');
    const { result } = renderHook(() => useThemeOption());

    act(() => {
      result.current.setTheme('light');
    });

    expect(setTheme).toHaveBeenCalledWith('light');
  });
});
