import type { CSSProperties } from 'react';
import { CAREER_DOTS } from './career-data';

const xs = CAREER_DOTS.map(({ x }) => x);
const START = Math.min(...xs);
const END = Math.max(...xs);

/** Where an x position sits along the graph, from 0 at the first commit to 1 at the head. */
export const careerProgress = (x: number) =>
  Math.round(((x - START) / (END - START)) * 1000) / 1000;

export const progress = (value: number) => ({ '--p': careerProgress(value) }) as CSSProperties;
