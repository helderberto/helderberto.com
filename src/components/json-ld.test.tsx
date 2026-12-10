import { render } from '@/lib/testing-library';
import { assert, describe, expect, it } from 'vitest';
import { JsonLd } from './json-ld';

function readScript(data: Record<string, unknown>) {
  render(<JsonLd data={data} />);
  const script = document.querySelector('script[type="application/ld+json"]');
  assert(script);
  return script;
}

describe('JsonLd', () => {
  it('serializes data as JSON-LD', () => {
    const script = readScript({ '@type': 'Person', name: 'Ada' });
    expect(JSON.parse(script.innerHTML)).toEqual({
      '@type': 'Person',
      name: 'Ada',
    });
  });

  it('escapes < so data cannot close the script tag', () => {
    const name = '</script><script>alert(1)</script>';
    const script = readScript({ name });
    expect(script.innerHTML).not.toContain('<');
    expect(JSON.parse(script.innerHTML)).toEqual({ name });
  });
});
