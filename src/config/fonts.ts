import { Geist, Geist_Mono, Sora } from 'next/font/google';

export const FONT_VARIABLES = {
  sans: '--font-geist',
  mono: '--font-geist-mono',
  brand: '--font-sora',
} as const;

const sans = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });
const mono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-geist-mono',
});
const brand = Sora({
  subsets: ['latin'],
  display: 'swap',
  weight: '600',
  variable: '--font-sora',
});

export const fontVariableClassNames = [sans.variable, mono.variable, brand.variable].join(' ');
