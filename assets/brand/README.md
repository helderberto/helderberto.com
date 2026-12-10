# helderberto brand

Everything from the redesign canvas, saved so it doesn't depend on it.

| Folder    | What's in it                                                                                                                                                      |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logo/`   | The commit h: marks for dark and light grounds, black and white, a 16px cut, app icons, a theme-aware `favicon.svg`, lockups                                      |
| `png/`    | Rendered app icons (512, 192, Apple 180) and marks (512)                                                                                                          |
| `colors/` | `tokens.json` and `tokens.css`: Catppuccin Mocha (dark) and Latte (light) with coral and mauve as the pair, plus type, spacing, radius and motion tokens in `rem` |
| `icons/`  | 20 duotone icons on a 24px grid. Stroke follows `currentColor`, the accent shape uses `--brand-2`                                                                 |
| `boards/` | Source of every final design board (`.dc.html`). Exact sizes and colours live here                                                                                |

## Logo

- An h drawn as a git graph: a branch splits off and both land.
- Coral `#ff5c8a` on dark, red `#d20f39` on light. Never recolour it outside the tokens.
- Wordmark: `helderberto` in Sora 600, tracking -0.04em, no trailing dot. The lockups use live text, so they need Sora loaded.
- Small sizes need a heavier stroke: 7 at 16px, 6 at 24px, 5.5 at 32px, 5 from 48px.

## Type

Geist for UI, Geist Mono for labels and code, Sora 600 for the wordmark only. Sizes are `rem` and fluid with `clamp()`; see `colors/tokens.css`.
