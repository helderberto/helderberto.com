import { Mermaid } from '@/features/markdown';
import styles from './flow-diagrams.module.css';

interface FlowDiagramsProps {
  review: string;
  build: string;
}

export function FlowDiagrams({ review, build }: FlowDiagramsProps) {
  return (
    <div className={styles.grid}>
      <div className={styles.item}>
        <h3 className={styles.heading}>
          <code>/hb:review</code> is a panel, not a prompt
        </h3>
        <p className={styles.text}>
          Each reviewer runs in its own subagent with a fresh context, so
          accessibility reasoning doesn&apos;t bleed into security. A finding
          two reviewers reach on their own ranks highest.
        </p>
        <Mermaid chart={review} />
      </div>
      <div className={styles.item}>
        <h3 className={styles.heading}>
          <code>/hb:build --all</code> works a task graph
        </h3>
        <p className={styles.text}>
          Each frontier ticket gets an implementer in its own git worktree. The
          orchestrator writes no feature code: it merges finished branches into
          the integration branch, and a merge that unblocks tickets refills the
          frontier at once.
        </p>
        <Mermaid chart={build} />
      </div>
    </div>
  );
}
