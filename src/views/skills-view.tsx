import { PageFrame, PageTransition } from '@/components';
import {
  ANY_AGENT,
  FlowDiagrams,
  FlowExplorer,
  FlowSelectionProvider,
  flowSteps,
  groupSkills,
  InstallList,
  installOptions,
  onRamps,
  SkillCatalog,
  SkillsClose,
  SkillsHero,
} from '@/features/skills';
import type { SkillsCatalog } from '@/types/skills';
import styles from './skills-view.module.css';

interface SkillsViewProps {
  catalog: SkillsCatalog;
  diagrams: string[];
}

const installCommand =
  installOptions.find((option) => option.agent === ANY_AGENT)?.commands[0] ?? '';

export function SkillsView({ catalog, diagrams }: SkillsViewProps) {
  const [review = '', build = ''] = diagrams;
  const groups = groupSkills(
    catalog.skills,
    flowSteps.map((step) => step.name),
  );
  const otherCount = groups.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <PageTransition>
      <PageFrame>
        <FlowSelectionProvider>
          <SkillsHero skillCount={catalog.skills.length} agentCount={catalog.agents.length} />
          <div className={styles.body}>
            <section id="flow" aria-labelledby="flow-title" className={styles.section}>
              <h2 id="flow-title" className={styles.heading}>
                The main flow, step by step.
              </h2>
              <p className={styles.intro}>
                Most work runs along eight typed commands, from triage to retro. They never chain on
                their own: each one ends with a filled-in <code>Next:</code> line, so you pull the
                trigger yourself. Pick a step, or use the arrow keys, to see what it does, what it
                pulls in, and its part of the dark-mode walkthrough from the docs.
              </p>
              <FlowExplorer steps={flowSteps} onRamps={onRamps} />
            </section>

            <section aria-labelledby="fan-out-title" className={styles.section}>
              <h2 id="fan-out-title" className={styles.heading}>
                Where the flow fans out
              </h2>
              <p className={styles.intro}>
                Two steps run work in parallel subagents, which a stepper can&apos;t show.
              </p>
              <FlowDiagrams review={review} build={build} />
            </section>

            <section id="install" aria-labelledby="install-title" className={styles.section}>
              <h2 id="install-title" className={styles.heading}>
                Install
              </h2>
              <p className={styles.intro}>
                Pick one install per agent, or every skill shows up twice. Codex invokes skills as{' '}
                <code>$hb:&lt;skill&gt;</code>; the others use <code>/hb:&lt;skill&gt;</code>.
              </p>
              <InstallList options={installOptions} />
              <p className={styles.requirements}>
                <strong>Requirements:</strong> nothing at runtime. Skills are Markdown plus a few
                bash helper scripts. <code>/hb:to-pr</code> needs an authenticated GitHub CLI (
                <code>gh</code>
                ). Codex needs CLI 0.131 or later.
              </p>
            </section>

            <section id="catalog" aria-labelledby="catalog-title" className={styles.section}>
              <h2 id="catalog-title" className={styles.heading}>
                The other {otherCount} skills
              </h2>
              <p className={styles.intro}>
                Grouped the way the README groups them. Each name links to its SKILL.md.
              </p>
              <SkillCatalog groups={groups} agents={catalog.agents} />
            </section>

            <SkillsClose
              version={catalog.version}
              changelogUrl={catalog.changelogUrl}
              repoUrl={catalog.repoUrl}
              installCommand={installCommand}
            />
          </div>
        </FlowSelectionProvider>
      </PageFrame>
    </PageTransition>
  );
}
