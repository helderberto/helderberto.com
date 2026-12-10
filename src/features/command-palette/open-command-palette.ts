export const OPEN_COMMAND_PALETTE_EVENT = 'command-palette:open';

export const openCommandPalette = () => {
  window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
};
