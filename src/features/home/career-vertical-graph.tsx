'use client';

import { useRevealOnce } from '@/hooks/use-reveal-once';
import { useState, type CSSProperties } from 'react';
import { CAREER_DESCRIPTION } from './career-data';
import { careerProgress, progress } from './career-motion';
import { VERTICAL_GRAPH, verticalLines, verticalRows } from './career-vertical';
import styles from './career-vertical-graph.module.css';

const { width, pitch } = VERTICAL_GRAPH;
const rows = verticalRows();
const lines = verticalLines();
const height = rows.length * pitch;
const rem = (px: number) => `${px / 16}rem`;

export function CareerVerticalGraph() {
  const graphRef = useRevealOnce<SVGSVGElement>();
  const [active, setActive] = useState<string>();

  return (
    <div className={styles.vertical} style={{ '--rows': rows.length } as CSSProperties}>
      <svg
        ref={graphRef}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={CAREER_DESCRIPTION}
        className={styles.graph}
        style={{ width: rem(width), height: rem(height) }}
      >
        {lines.map(({ d, tone, from, to }) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            className={`${styles.line} ${styles[tone]}`}
            style={
              {
                ...progress(from),
                '--span': careerProgress(to) - careerProgress(from),
              } as CSSProperties
            }
          />
        ))}
        {rows.map(({ x, y, lane, tone, solid, head }) => (
          <circle
            key={x}
            cx={VERTICAL_GRAPH.lanes[lane]}
            cy={y}
            r={head ? 8 : 7}
            className={`${styles.dot} ${solid ? styles.solid : styles.hollow} ${styles[tone]}`}
            style={progress(x)}
          />
        ))}
      </svg>
      {rows.map(({ label, lane, y }) =>
        label ? (
          // Focusable so keyboard users trigger the same highlight as hover (WCAG 2.1.1).
          <span
            key={label}
            role="img"
            aria-label={label}
            // eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex
            tabIndex={0}
            className={styles.commit}
            style={{
              left: rem(VERTICAL_GRAPH.lanes[lane] ?? 0),
              top: rem(y),
            }}
            onMouseEnter={() => setActive(label)}
            onMouseLeave={() => setActive(undefined)}
            onFocus={() => setActive(label)}
            onBlur={() => setActive(undefined)}
          />
        ) : null,
      )}
      <ol className={styles.rows}>
        {rows.map(({ x, label, year, branch, tone }) => (
          <li key={x} className={styles.row}>
            {year ? <span className={styles.year}>{year}</span> : null}
            {label ? (
              <span className={styles.label} data-active={label === active ? 'true' : undefined}>
                {label}
              </span>
            ) : null}
            {branch ? (
              <span className={`${styles.branch} ${styles[`${tone}Text`]}`}>{branch}</span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
