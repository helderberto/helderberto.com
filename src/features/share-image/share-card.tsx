import { ShareLogo } from './share-logo';
import {
  CORNER_INSET,
  GRID_STEP,
  HAIRLINE_BOTTOM,
  LEDE_MAX_WIDTH,
  SAFE_AREA,
  SHARE_COLORS,
  SHARE_FONTS,
  SHARE_SIZE,
  TITLE_MAX_WIDTH,
} from './share-tokens';
import { titleSize } from './title-size';

export interface ShareCardProps {
  eyebrow: string;
  title: string;
  meta?: string;
  lede?: string;
}

const CORNERS = [
  { id: 'top-left', top: CORNER_INSET, left: CORNER_INSET },
  { id: 'top-right', top: CORNER_INSET, right: CORNER_INSET },
  { id: 'bottom-left', bottom: CORNER_INSET, left: CORNER_INSET },
  { id: 'bottom-right', bottom: CORNER_INSET, right: CORNER_INSET },
];

const { bg, text, muted, subtle, brand, brand2, grid } = SHARE_COLORS;
const gridLine = (direction: string) => `linear-gradient(${direction}${grid} 1px, transparent 1px)`;

const background = [
  `radial-gradient(ellipse 55% 75% at 100% 0%, ${SHARE_COLORS.glowBrand}, transparent 70%)`,
  `radial-gradient(ellipse 40% 55% at 78% 0%, ${SHARE_COLORS.glowBrand2}, transparent 70%)`,
  gridLine(''),
  gridLine('90deg, '),
].join(', ');

export function ShareCard({ eyebrow, title, meta, lede }: ShareCardProps) {
  return (
    <div
      style={{
        display: 'flex',
        position: 'relative',
        width: SHARE_SIZE.width,
        height: SHARE_SIZE.height,
        padding: SAFE_AREA,
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: bg,
        backgroundImage: background,
        backgroundSize: `100% 100%, 100% 100%, ${GRID_STEP}px ${GRID_STEP}px, ${GRID_STEP}px ${GRID_STEP}px`,
        color: text,
      }}
    >
      {CORNERS.map(({ id, ...position }) => (
        <div
          key={id}
          style={{
            display: 'flex',
            position: 'absolute',
            width: 26,
            height: 26,
            alignItems: 'center',
            justifyContent: 'center',
            color: subtle,
            fontFamily: SHARE_FONTS.mono,
            fontSize: 26,
            lineHeight: '26px',
            ...position,
          }}
        >
          +
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <ShareLogo />
        <div style={{ display: 'flex', fontFamily: SHARE_FONTS.mono, fontSize: 22, color: subtle }}>
          {eyebrow}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: SHARE_FONTS.brand,
            fontWeight: 600,
            fontSize: titleSize(title),
            lineHeight: 1.08,
            letterSpacing: '-0.04em',
            color: text,
            maxWidth: TITLE_MAX_WIDTH,
            textWrap: 'balance',
          }}
        >
          {title}
        </div>
        {meta ? (
          <div
            style={{
              display: 'flex',
              marginTop: 32,
              fontFamily: SHARE_FONTS.mono,
              fontSize: 24,
              color: muted,
            }}
          >
            {meta}
          </div>
        ) : null}
        {lede ? (
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              maxWidth: LEDE_MAX_WIDTH,
              fontFamily: SHARE_FONTS.sans,
              fontSize: 28,
              lineHeight: 1.45,
              color: muted,
            }}
          >
            {lede}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontFamily: SHARE_FONTS.mono,
          fontSize: 22,
          color: muted,
        }}
      >
        helderberto.com
      </div>
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: SAFE_AREA,
          right: SAFE_AREA,
          bottom: HAIRLINE_BOTTOM,
          height: 2,
          backgroundImage: `linear-gradient(90deg, ${brand}, ${brand2})`,
        }}
      />
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          right: 60,
          bottom: 32,
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: brand2,
        }}
      />
    </div>
  );
}
