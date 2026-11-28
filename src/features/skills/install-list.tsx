import { InlineCode } from './inline-code';
import type { InstallOption } from './install-options';
import styles from './install-list.module.css';

interface InstallListProps {
  options: InstallOption[];
}

export function InstallList({ options }: InstallListProps) {
  return (
    <dl className={styles.list}>
      {options.map((option) => (
        <div key={option.agent} className={styles.row}>
          <dt className={styles.agent}>{option.agent}</dt>
          <dd className={styles.body}>
            {option.commands.length > 0 && (
              <pre className={styles.commands}>
                <code>{option.commands.join('\n')}</code>
              </pre>
            )}
            {(option.note || option.guide) && (
              <p className={styles.note}>
                {option.note && <InlineCode text={option.note} />}{' '}
                {option.guide && (
                  <a href={option.guide}>Read the {option.agent} setup guide</a>
                )}
              </p>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
