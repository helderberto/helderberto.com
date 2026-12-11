import { formatDownloads } from './format-downloads';

describe('formatDownloads', () => {
  it('shortens large counts', () => {
    expect(formatDownloads(1_312_143)).toBe('1.3M/mo');
    expect(formatDownloads(660)).toBe('660/mo');
    expect(formatDownloads(12_400)).toBe('12.4K/mo');
  });
});
