import { act, renderHook } from '@/lib/testing-library';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useNavigateAndFocus } from './use-navigate-and-focus';

const push = vi.hoisted(() => vi.fn());
const route = vi.hoisted(() => ({ pathname: '/' }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
  usePathname: () => route.pathname,
}));

beforeEach(() => {
  route.pathname = '/';
  document.body.innerHTML = '<main id="main"><h1>Page</h1></main>';
});

function setup() {
  const view = renderHook(() => useNavigateAndFocus());
  const arrive = (pathname: string) => {
    route.pathname = pathname;
    view.rerender();
  };
  return { navigate: (href: string) => act(() => view.result.current(href)), arrive };
}

describe('useNavigateAndFocus', () => {
  it('pushes the route', () => {
    const { navigate } = setup();
    navigate('/projects');
    expect(push).toHaveBeenCalledWith('/projects');
  });

  it('focuses the heading once the new page is shown', () => {
    const { navigate, arrive } = setup();
    navigate('/projects');
    expect(document.activeElement).toBe(document.body);

    act(() => arrive('/projects'));

    expect(document.activeElement).toBe(document.querySelector('h1'));
  });

  it('ignores the hash and query when waiting for the page', () => {
    const { navigate, arrive } = setup();
    navigate('/skills#flow-tab-grill');
    act(() => arrive('/skills'));
    expect(document.activeElement).toBe(document.querySelector('h1'));
  });

  it('leaves focus alone on later navigations it did not start', () => {
    const { navigate, arrive } = setup();
    navigate('/projects');
    act(() => arrive('/projects'));
    document.body.focus();
    (document.activeElement as HTMLElement).blur();

    act(() => arrive('/about'));

    expect(document.activeElement).toBe(document.body);
  });

  it('does not wait when already on the target page', () => {
    route.pathname = '/skills';
    const { navigate, arrive } = setup();
    navigate('/skills#other');
    act(() => arrive('/about'));
    expect(document.activeElement).toBe(document.body);
  });

  it('loads the page on the main site from the resume subdomain', () => {
    const assign = vi.fn();
    vi.stubGlobal('location', { host: 'resume.helderberto.com', assign });
    const { navigate } = setup();

    navigate('/projects');

    expect(assign).toHaveBeenCalledWith('https://helderberto.com/projects');
    expect(push).not.toHaveBeenCalled();
  });
});
