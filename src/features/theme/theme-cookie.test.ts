import { runInThisContext } from 'node:vm';
import { SYNC_THEME_SCRIPT, themeCookie } from './theme-cookie';

const clearCookie = () => {
  document.cookie = 'theme=; path=/; max-age=0';
};

describe('themeCookie', () => {
  it('shares the choice with every subdomain on the live site', () => {
    expect(themeCookie({ theme: 'dark', hostname: 'resume.helderberto.com' })).toBe(
      'theme=dark; path=/; max-age=31536000; samesite=lax; domain=helderberto.com',
    );
    expect(themeCookie({ theme: 'light', hostname: 'helderberto.com' })).toContain(
      'domain=helderberto.com',
    );
  });

  it('stays on the current host elsewhere', () => {
    expect(themeCookie({ theme: 'dark', hostname: 'localhost' })).toBe(
      'theme=dark; path=/; max-age=31536000; samesite=lax',
    );
  });
});

describe('SYNC_THEME_SCRIPT', () => {
  afterEach(() => {
    clearCookie();
    localStorage.clear();
  });

  it('copies the shared choice into local storage', () => {
    localStorage.setItem('theme', 'light');
    document.cookie = 'other=1; path=/';
    document.cookie = 'theme=dark; path=/';

    runInThisContext(SYNC_THEME_SCRIPT);

    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('keeps local storage without a shared choice', () => {
    localStorage.setItem('theme', 'light');

    runInThisContext(SYNC_THEME_SCRIPT);

    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('ignores values that are not a theme option', () => {
    document.cookie = 'theme=purple; path=/';

    runInThisContext(SYNC_THEME_SCRIPT);

    expect(localStorage.getItem('theme')).toBeNull();
  });
});
