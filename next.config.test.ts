import { describe, expect, it } from 'vitest';
import nextConfig from './next.config.mjs';

describe('next config', () => {
  it('inlines CSS so no stylesheet blocks rendering', () => {
    expect(nextConfig.experimental?.inlineCss).toBe(true);
  });

  it('exports a static site', () => {
    expect(nextConfig.output).toBe('export');
  });
});
