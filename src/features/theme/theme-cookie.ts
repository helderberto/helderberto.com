import { THEME_OPTIONS } from './theme-options';

const SITE_DOMAIN = 'helderberto.com';
const STORAGE_KEY = 'theme';
const ONE_YEAR = 60 * 60 * 24 * 365;

interface ThemeCookieOptions {
  theme: string;
  hostname: string;
}

// Local storage is per origin, so the resume subdomain can't see the main site's choice.
// A cookie on the parent domain carries it across.
export function themeCookie({ theme, hostname }: ThemeCookieOptions) {
  const onSite = hostname === SITE_DOMAIN || hostname.endsWith(`.${SITE_DOMAIN}`);
  const cookie = `${STORAGE_KEY}=${theme}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  return onSite ? `${cookie}; domain=${SITE_DOMAIN}` : cookie;
}

// Runs in <head> before next-themes reads local storage, so the page never flashes the wrong theme.
export const SYNC_THEME_SCRIPT = `try{var m=document.cookie.match(/(?:^|; )${STORAGE_KEY}=(${THEME_OPTIONS.join('|')})(?:;|$)/);if(m){localStorage.setItem('${STORAGE_KEY}',m[1])}}catch(e){}`;
