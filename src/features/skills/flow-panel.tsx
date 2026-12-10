import type { FlowStep } from './flow-steps';
import { InlineCode } from './inline-code';
import styles from './flow-panel.module.css';

interface FlowPanelProps {
  step: FlowStep;
  position: number;
  total: number;
}

export function FlowPanel({ step, position, total }: FlowPanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.details}>
        <p className={styles.label}>
          Step {position} of {total} · {step.phase}
        </p>
        <h3 className={styles.title}>
          <code>/hb:{step.name}</code>
        </h3>
        <p className={styles.summary}>
          <InlineCode text={step.summary} />
        </p>
        <dl className={styles.facts}>
          <dt>Usage</dt>
          <dd>
            <code className={styles.usage}>{step.usage}</code>
          </dd>
          <dt>Pulls in</dt>
          <dd>
            {step.pulls.length ? (
              <ul className={styles.pulls}>
                {step.pulls.map((name) => (
                  <li key={name}>
                    <a href={`#${name}`} className={styles.pull}>
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              'No other skills'
            )}
            <span className={styles.hint}>The skills it uses light up in the catalog below.</span>
          </dd>
          <dt>Ends with</dt>
          <dd className={styles.next}>
            <InlineCode text={step.next} />
          </dd>
        </dl>
      </div>
      <figure className={styles.terminal} aria-labelledby={`${step.name}-transcript`}>
        <figcaption id={`${step.name}-transcript`} className={styles.caption}>
          docs/workflow.md
        </figcaption>
        <pre className={styles.transcript}>
          {step.transcript.map((line) => (
            <span key={line} className={line.startsWith('You:') ? styles.you : styles.ai}>
              {line}
              {'\n'}
            </span>
          ))}
        </pre>
      </figure>
    </div>
  );
}
