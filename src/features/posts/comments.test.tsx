import { Giscus } from '@/lib/giscus';
import { act, render, waitFor } from '@/lib/testing-library';
import { useTheme } from '@/lib/next-themes';
import { describe, expect, it, vi } from 'vitest';
import { Comments, COMMENTS_ROOT_MARGIN } from './comments';

vi.mock('@giscus/react', () => ({ default: vi.fn(() => null) }));
vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

type Report = (entries: Partial<IntersectionObserverEntry>[]) => void;

function stubObserver() {
  const state = { report: (() => {}) as Report, options: undefined as IntersectionObserverInit | undefined };
  class FakeObserver {
    constructor(callback: Report, options?: IntersectionObserverInit) {
      state.report = callback;
      state.options = options;
    }
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return state;
}

function mockTheme(resolvedTheme: string | undefined) {
  vi.mocked(useTheme).mockReturnValue({
    resolvedTheme,
    setTheme: vi.fn(),
    themes: [],
  });
}

async function renderNearViewport(resolvedTheme: string | undefined) {
  mockTheme(resolvedTheme);
  const observer = stubObserver();
  render(<Comments />);
  act(() => observer.report([{ isIntersecting: true }]));
  await waitFor(() => expect(Giscus).toHaveBeenCalled());
  return vi.mocked(Giscus).mock.lastCall?.[0];
}

describe('Comments', () => {
  it('loads giscus for this repository by pathname', async () => {
    expect(await renderNearViewport('light')).toMatchObject({
      repo: 'helderberto/helderberto.com',
      repoId: 'R_kgDONIpxLw',
      mapping: 'pathname',
      loading: 'lazy',
    });
  });

  it('uses Catppuccin Mocha in dark mode', async () => {
    expect(await renderNearViewport('dark')).toMatchObject({ theme: 'catppuccin_mocha' });
  });

  it.each(['light', undefined])('falls back to Catppuccin Latte for %s', async (resolvedTheme) => {
    expect(await renderNearViewport(resolvedTheme)).toMatchObject({ theme: 'catppuccin_latte' });
  });

  it('loads giscus before the section scrolls into view', () => {
    mockTheme('light');
    const observer = stubObserver();
    render(<Comments />);

    expect(observer.options).toMatchObject({ rootMargin: COMMENTS_ROOT_MARGIN });
  });

  it('does not load giscus until the section nears the viewport', async () => {
    mockTheme('light');
    const observer = stubObserver();
    render(<Comments />);

    act(() => observer.report([{ isIntersecting: false }]));

    await new Promise((resolve) => setTimeout(resolve));
    expect(Giscus).not.toHaveBeenCalled();
  });
});
