import { afterEach, describe, expect, it } from 'vitest';
import { focusPageHeading } from './focus-page-heading';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('focusPageHeading', () => {
  it('focuses the main heading and makes it programmatically focusable', () => {
    document.body.innerHTML = '<main id="main"><h1>Projects</h1></main>';

    focusPageHeading();

    const heading = document.querySelector('h1');
    expect(document.activeElement).toBe(heading);
    expect(heading).toHaveAttribute('tabindex', '-1');
  });

  it('falls back to the main landmark without a heading', () => {
    document.body.innerHTML = '<main id="main"><p>Hi</p></main>';

    focusPageHeading();

    expect(document.activeElement).toBe(document.getElementById('main'));
    expect(document.getElementById('main')).toHaveAttribute('tabindex', '-1');
  });

  it('does nothing without a main landmark', () => {
    document.body.innerHTML = '<h1>Stray</h1>';

    focusPageHeading();

    expect(document.activeElement).toBe(document.body);
  });
});
