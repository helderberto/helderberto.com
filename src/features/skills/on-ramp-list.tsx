import { InlineCode } from './inline-code';
import type { OnRamp } from './on-ramps';
import styles from './on-ramp-list.module.css';

interface OnRampListProps {
  onRamps: OnRamp[];
  stepHref: (name: string) => string;
  onSelectStep: (name: string) => void;
}

export function OnRampList({
  onRamps,
  stepHref,
  onSelectStep,
}: OnRampListProps) {
  return (
    <section aria-labelledby="on-ramps" className={styles.section}>
      <h3 id="on-ramps" className={styles.heading}>
        On-ramps
      </h3>
      <p className={styles.intro}>
        Not every job starts at triage. These merge onto the flow partway.
      </p>
      <ul className={styles.list}>
        {onRamps.map((ramp) => (
          <li key={ramp.command} className={styles.card}>
            <p className={styles.when}>{ramp.when}</p>
            <code className={styles.command}>{ramp.command}</code>
            <p className={styles.how}>
              <InlineCode text={ramp.how} />
            </p>
            <a
              href={stepHref(ramp.mergesAt)}
              className={styles.merge}
              onClick={(event) => {
                event.preventDefault();
                onSelectStep(ramp.mergesAt);
              }}
            >
              Merges at <code>{ramp.mergesAt}</code>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
