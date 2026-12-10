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

const texts = (items: typeof CAREER_YEARS, className?: string) =>
  items.map(({ name, x, y, anchor }) => (
    <text key={name} x={x} y={y} textAnchor={anchor} className={className}>
      {name}
    </text>
  ));

export function CareerGraph() {
  const { width, height } = CAREER_VIEWBOX;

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
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={CAREER_DESCRIPTION}
          className={styles.graph}
        >
          {CAREER_LINES.map(({ d, tone }) => (
            <path key={d} d={d} className={`${styles.line} ${styles[tone]}`} />
          ))}
          {CAREER_DOTS.map(({ x, y, tone, solid, head }) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={head ? 8 : 7}
              className={`${solid ? styles.solid : styles.hollow} ${styles[tone]}`}
            />
          ))}
          {texts(CAREER_COMPANIES, styles.label)}
          {texts(CAREER_NOTES, styles.label)}
          {texts(CAREER_YEARS, styles.year)}
          {texts(CAREER_BRANCHES, styles.branch)}
        </svg>
      </div>
    </section>
  );
}
