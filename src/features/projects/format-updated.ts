const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatUpdated(iso: string) {
  return formatter.format(new Date(iso));
}
