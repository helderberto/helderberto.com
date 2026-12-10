import { describe, expect, it } from 'vitest';
import { sharedOpenGraph, sharedTwitter } from './shared-metadata';

describe('shared metadata', () => {
  it('leaves images to the opengraph-image files', () => {
    expect(sharedOpenGraph).toEqual({
      locale: 'en_US',
      siteName: 'Helder Burato Berto',
    });
    expect(sharedTwitter).toEqual({
      card: 'summary_large_image',
      creator: '@helderburato',
    });
  });
});
