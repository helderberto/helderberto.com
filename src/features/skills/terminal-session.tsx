import styles from './terminal-session.module.css';

interface Turn {
  command: string;
  reply: string[];
  next?: string;
}

// Quoted from docs/workflow.md in the agent-skills repo.
const session: Turn[] = [
  {
    command: '/hb:triage add dark mode support',
    reply: ['L, fuzzy feature → /hb:grill dark mode'],
  },
  {
    command: '/hb:grill dark mode',
    reply: [
      'Interviews you in rounds; writes settled terms to the glossary and ADRs inline.',
    ],
    next: '/hb:to-spec dark-mode',
  },
];

export function TerminalSession() {
  return (
    <figure className={styles.terminal} aria-labelledby="session-caption">
      <figcaption id="session-caption" className={styles.bar}>
        A session, from docs/workflow.md
      </figcaption>
      <div className={styles.body}>
        {session.map((turn) => (
          <div key={turn.command} className={styles.turn}>
            <p>
              <span className={styles.speaker}>You:</span>{' '}
              <code className={styles.command}>{turn.command}</code>
            </p>
            {turn.reply.map((line) => (
              <p key={line}>
                <span className={styles.speaker}>AI:</span> {line}
              </p>
            ))}
            {turn.next && (
              <p className={styles.next}>
                Next: <code className={styles.command}>{turn.next}</code>
              </p>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
