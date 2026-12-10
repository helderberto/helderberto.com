export const isApplePlatform = () => /Mac|iP/.test(navigator.platform);

export const shortcutKeys = (apple: boolean) =>
  apple ? { hint: '⌘ K', aria: 'Meta+K' } : { hint: 'Ctrl K', aria: 'Control+K' };

export function isPaletteShortcut(event: KeyboardEvent, apple: boolean) {
  const modifier = apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
  return (
    modifier &&
    !event.shiftKey &&
    !event.altKey &&
    !event.isComposing &&
    event.key.toLowerCase() === 'k'
  );
}
