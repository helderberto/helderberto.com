import { renderHook } from '@/lib/testing-library';
import { useSiteHref } from './use-site-href';

describe('useSiteHref', () => {
  it('keeps paths relative on the main site', () => {
    const { result } = renderHook(() => useSiteHref());

    expect(result.current('/posts')).toBe('/posts');
  });

  it('points paths at the main site from the resume subdomain', () => {
    vi.stubGlobal('location', new URL('https://resume.helderberto.com/'));

    const { result } = renderHook(() => useSiteHref());

    expect(result.current('/skills#flow-tab-grill')).toBe(
      'https://helderberto.com/skills#flow-tab-grill',
    );
  });
});
