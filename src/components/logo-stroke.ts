export const LOGO_STROKES = [
  { upTo: 16, width: 7 },
  { upTo: 24, width: 6 },
  { upTo: 32, width: 5.5 },
] as const;

export const LOGO_LARGE_STROKE = 5;

export function logoStrokeWidth(size: number) {
  return LOGO_STROKES.find(({ upTo }) => size <= upTo)?.width ?? LOGO_LARGE_STROKE;
}
