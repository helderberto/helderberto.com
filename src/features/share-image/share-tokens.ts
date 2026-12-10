export const SHARE_SIZE = { width: 1200, height: 630 } as const;
export const SHARE_CONTENT_TYPE = 'image/png';

export const SAFE_AREA = 64;
export const GRID_STEP = 64;
export const CORNER_INSET = 28;
export const HAIRLINE_BOTTOM = 36;
export const TITLE_MAX_WIDTH = SHARE_SIZE.width - SAFE_AREA * 2;
export const LEDE_MAX_WIDTH = 880;

export const MAX_TAGS = 3;
export const LEDE_MAX_LENGTH = 110;

export const TITLE_STEPS = [
  { maxLength: 40, size: 72 },
  { maxLength: 70, size: 60 },
] as const;
export const TITLE_MIN_SIZE = 52;

/** Catppuccin Mocha, copied from assets/brand/colors/tokens.css because Satori has no CSS variables. */
export const SHARE_COLORS = {
  bg: '#11111b',
  text: '#cdd6f4',
  muted: '#a6adc8',
  subtle: '#7f849c',
  brand: '#ff5c8a',
  brand2: '#cba6f7',
  grid: '#191927',
  glowBrand: '#ff5c8a2e',
  glowBrand2: '#cba6f71f',
} as const;

export const SHARE_FONTS = {
  brand: 'Sora',
  sans: 'Geist',
  mono: 'Geist Mono',
} as const;
