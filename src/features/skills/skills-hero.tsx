import { CopyCommand } from './copy-command';
import styles from './skills-hero.module.css';
import { TerminalSession } from './terminal-session';

interface SkillsHeroProps {
  skillCount: number;
  agentCount: number;
  installCommand: string;
}

export function SkillsHero({
  skillCount,
  agentCount,
  installCommand,
}: SkillsHeroProps) {
  return (
    <section aria-labelledby="skills-title" className={styles.hero}>
      <div className={styles.intro}>
        <h1 id="skills-title" className={styles.title}>
          Agent skills: my SDLC toolbelt for AI coding agents
        </h1>
        <p className={styles.lead}>
          The workflows, quality gates, and habits I want my coding agent to
          follow, from a fuzzy idea to a merged PR. Plain Markdown, so Claude
          Code, Codex, Cursor, Copilot, and any agent that reads instruction
          files can use them.
        </p>
        <p className={styles.fact}>
          <strong>
            {skillCount} skills, {agentCount} subagents
          </strong>
          , zero runtime dependencies.
        </p>
        <div className={styles.actions}>
          <CopyCommand command={installCommand} label="install command" />
          <a href="#flow" className={styles.cta}>
            Walk the flow
          </a>
        </div>
      </div>
      <TerminalSession />
    </section>
  );
}
