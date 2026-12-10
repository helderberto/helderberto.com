import { SHARE_COLORS, SHARE_FONTS } from './share-tokens';

const LOGO_SIZE = 56;
const LOGO_STROKE = 5;

/** Same geometry as src/components/logo.tsx, with the Mocha colors inline for Satori. */
export function ShareLogo() {
  const { brand, bg, text } = SHARE_COLORS;

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <svg
        width={LOGO_SIZE}
        height={LOGO_SIZE}
        viewBox="0 0 64 64"
        fill="none"
        stroke={brand}
        strokeWidth={LOGO_STROKE}
        strokeLinecap="round"
      >
        <path d="M18 14 V50" />
        <path d="M18 36 A14 14 0 0 1 46 36 V50" />
        <circle cx="18" cy="12" r="5.5" fill={bg} />
        <circle cx="18" cy="52" r="5.5" fill={brand} />
        <circle cx="46" cy="52" r="5.5" fill={brand} />
      </svg>
      <div
        style={{
          display: 'flex',
          marginLeft: 16,
          fontFamily: SHARE_FONTS.brand,
          fontWeight: 600,
          fontSize: 34,
          letterSpacing: '-0.04em',
          color: text,
        }}
      >
        helderberto
      </div>
    </div>
  );
}
