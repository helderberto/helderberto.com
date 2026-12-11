const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

export function formatDownloads(downloads: number): string {
  return `${compact.format(downloads)}/mo`;
}
