'use client';

import type { SkillAgent, SkillTier } from '@/types/skills';
import { useFlowSelection } from './flow-selection';
import type { SkillGroup } from './group-skills';
import { InlineCode } from './inline-code';
import styles from './skill-catalog.module.css';

interface SkillCatalogProps {
  groups: SkillGroup[];
  agents: SkillAgent[];
}

const tierLabels: Record<SkillTier, string> = {
  typed: 'Typed',
  both: 'Auto',
  model: 'Model',
};

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/-$/, '');

export function SkillCatalog({ groups, agents }: SkillCatalogProps) {
  const { step } = useFlowSelection();
  const lit = new Set(step.pulls);

  return (
    <>
      <dl className={styles.legend}>
        <div>
          <dt className={styles.badge}>{tierLabels.typed}</dt>
          <dd>you type it</dd>
        </div>
        <div>
          <dt className={styles.badge}>{tierLabels.both}</dt>
          <dd>you type it, or the agent picks it up from the task</dd>
        </div>
        <div>
          <dt className={styles.badge}>{tierLabels.model}</dt>
          <dd>only the agent pulls it in, no command</dd>
        </div>
        <div>
          <dt className={styles.lit}>Lit</dt>
          <dd>used by the selected step</dd>
        </div>
      </dl>
      {groups.map((group) => (
        <section
          key={group.name}
          aria-labelledby={`group-${slug(group.name)}`}
          className={styles.group}
        >
          <h3 id={`group-${slug(group.name)}`} className={styles.heading}>
            {group.name}
          </h3>
          <ul className={styles.grid}>
            {group.skills.map((skill) => (
              <li
                key={skill.name}
                id={skill.name}
                className={styles.card}
                data-lit={lit.has(skill.name)}
              >
                <div className={styles.top}>
                  <a href={skill.url} className={styles.name}>
                    {skill.name}
                    {lit.has(skill.name) ? (
                      <span className="sr-only">, used by the selected step</span>
                    ) : null}
                  </a>
                  <span className={styles.badge}>
                    <span className="sr-only">Tier: </span>
                    {tierLabels[skill.tier]}
                  </span>
                </div>
                <p className={styles.blurb}>
                  <InlineCode text={skill.blurb} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="group-agents" className={styles.group}>
        <h3 id="group-agents" className={styles.heading}>
          Subagents, Claude Code only
        </h3>
        <ul className={styles.grid}>
          {agents.map((agent) => (
            <li key={agent.name} id={agent.name} className={styles.card}>
              <div className={styles.top}>
                <a href={agent.url} className={styles.name}>
                  {agent.name}
                </a>
              </div>
              <p className={styles.blurb}>{agent.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
