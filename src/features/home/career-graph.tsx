'use client';

import { useRevealOnce } from '@/hooks/use-reveal-once';
import { useState } from 'react';
import {
  CAREER_BRANCHES,
  CAREER_COMMAND,
  CAREER_COMPANIES,
  CAREER_DESCRIPTION,
  CAREER_DOTS,
  CAREER_LINES,
  CAREER_NOTES,
  CAREER_TITLE,
  CAREER_VIEWBOX,
  CAREER_YEARS,
} from './career-data';
import styles from './career-graph.module.css';
import { careerProgress, progress } from './career-motion';
import { CareerVerticalGraph } from './career-vertical-graph';

interface TextOptions {
  className?: string;
  active?: string;
}

const texts = (items: typeof CAREER_YEARS, { className, active }: TextOptions = {}) =>
  items.map(({ name, x, y, anchor }) => (
    <text
      key={name}
      x={x}
      y={y}
      textAnchor={anchor}
      className={className}
      data-active={name === active ? 'true' : undefined}
    >
      {name}
    </text>
  ));

export function CareerGraph() {
  const { width, height } = CAREER_VIEWBOX;
  const graphRef = useRevealOnce<SVGSVGElement>();
  const [active, setActive] = useState<string>();

  return (
    <section className={styles.section} aria-labelledby="career-title">
      <div className={styles.header}>
        <h2 id="career-title" className={styles.title}>
          {CAREER_TITLE}
        </h2>
        <span className={styles.command}>{CAREER_COMMAND}</span>
      </div>
      {/* Keyboard users need focus to scroll this region (WCAG 2.1.1). */}
      {/* eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex */}
      <div className={styles.scroller} role="region" aria-label="Career graph" tabIndex={0}>
        <div className={styles.stage}>
          <svg
            ref={graphRef}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={CAREER_DESCRIPTION}
            className={styles.graph}
          >
            {CAREER_LINES.map(({ d, tone, from, to }) => (
              <path
                key={d}
                d={d}
                pathLength={1}
                className={`${styles.line} ${styles[tone]}`}
                style={
                  {
                    ...progress(from),
                    '--span': careerProgress(to) - careerProgress(from),
                  } as React.CSSProperties
                }
              />
            ))}
            {CAREER_DOTS.map(({ x, y, tone, solid, head }) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={head ? 8 : 7}
                className={`${styles.dot} ${solid ? styles.solid : styles.hollow} ${styles[tone]}`}
                style={progress(x)}
              />
            ))}
            {texts(CAREER_COMPANIES, { className: styles.label, active })}
            {texts(CAREER_NOTES, { className: styles.label, active })}
            {texts(CAREER_YEARS, { className: styles.year })}
            {texts(CAREER_BRANCHES, { className: styles.branch })}
          </svg>
          {CAREER_DOTS.map(({ x, y, label }) =>
            label ? (
              // Focusable so keyboard users trigger the same highlight as hover (WCAG 2.1.1).
              <span
                key={label}
                role="img"
                aria-label={label}
                // eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex
                tabIndex={0}
                className={styles.commit}
                style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` }}
                onMouseEnter={() => setActive(label)}
                onMouseLeave={() => setActive(undefined)}
                onFocus={() => setActive(label)}
                onBlur={() => setActive(undefined)}
              />
            ) : null,
          )}
        </div>
      </div>
      <CareerVerticalGraph />
    </section>
  );
}
