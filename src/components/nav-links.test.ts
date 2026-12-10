import { describe, expect, it } from 'vitest';
import { NAV_LINKS } from './nav-links';

describe('NAV_LINKS', () => {
  it('lists Posts, Projects, Skills and About in order', () => {
    expect(NAV_LINKS.map(({ label }) => label)).toEqual(['Posts', 'Projects', 'Skills', 'About']);
  });

  it('links to unique root-relative routes', () => {
    const hrefs = NAV_LINKS.map(({ href }) => href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
    hrefs.forEach((href) => expect(href).toMatch(/^\//));
  });
});
