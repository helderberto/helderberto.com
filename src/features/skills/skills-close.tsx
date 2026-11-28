import { CopyCommand } from './copy-command';
import styles from './skills-close.module.css';

interface SkillsCloseProps {
  version: string;
  changelogUrl: string;
  repoUrl: string;
  installCommand: string;
}

export function SkillsClose({
  version,
  changelogUrl,
  repoUrl,
  installCommand,
}: SkillsCloseProps) {
  return (
    <section aria-labelledby="start" className={styles.close}>
      <h2 id="start" className={styles.heading}>
        Start with one command
      </h2>
      <CopyCommand command={installCommand} label="install command" />
      <p className={styles.text}>
        Then type <code>/hb:triage</code> with whatever you&apos;re holding: an
        idea, a bug, a ticket, a PR link. It names the command to type next.
      </p>
      <ul className={styles.links}>
        <li>
          <a href={changelogUrl}>Read the v{version} changelog</a>
        </li>
        <li>
          <a href={repoUrl}>Browse the source on GitHub</a>
        </li>
      </ul>
    </section>
  );
}
