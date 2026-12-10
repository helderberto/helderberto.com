import type { CSSProperties } from 'react';
import { TERMINAL_LABEL, TERMINAL_LINES } from './sandwright-content';
import styles from './terminal.module.css';

// The `dark` class re-applies the Mocha tokens, so the terminal stays dark in both themes.
export function Terminal() {
  return (
    <figure className={`dark ${styles.terminal}`} aria-label={TERMINAL_LABEL}>
      <pre className={styles.output}>
        {TERMINAL_LINES.map(({ segments, running }, index) => {
          const text = segments.map((segment) => segment.text).join('');
          return (
            <code
              key={text}
              className={running ? `${styles.line} ${styles.running}` : styles.line}
              style={{ '--line-index': index } as CSSProperties}
            >
              {segments.map((segment) => (
                <span
                  key={segment.text}
                  className={segment.tone ? styles[segment.tone] : undefined}
                >
                  {segment.text}
                </span>
              ))}
            </code>
          );
        })}
      </pre>
    </figure>
  );
}
