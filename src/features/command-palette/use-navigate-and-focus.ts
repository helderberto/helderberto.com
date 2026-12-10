import { useSiteHref } from '@/hooks/use-site-href';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';
import { focusPageHeading } from './focus-page-heading';

const pathOf = (href: string) => href.split(/[?#]/)[0] ?? href;

/** Pushes a route, then moves focus to the new page's heading once it renders. */
export function useNavigateAndFocus() {
  const router = useRouter();
  const siteHref = useSiteHref();
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const pendingRef = useRef<string | null>(null);

  useEffect(() => {
    pathnameRef.current = pathname;
    if (pendingRef.current === pathname) {
      pendingRef.current = null;
      focusPageHeading();
    }
  }, [pathname]);

  return useCallback(
    (href: string) => {
      const url = siteHref(href);
      if (url !== href) {
        location.assign(url);
        return;
      }
      const target = pathOf(href);
      pendingRef.current = target === pathnameRef.current ? null : target;
      router.push(href);
    },
    [router, siteHref],
  );
}
