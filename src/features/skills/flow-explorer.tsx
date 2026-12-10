'use client';

import { useEffect, useRef } from 'react';
import { FlowPanel } from './flow-panel';
import { useFlowSelection } from './flow-selection';
import type { FlowStep } from './flow-steps';
import { OnRampList } from './on-ramp-list';
import type { OnRamp } from './on-ramps';
import { flowTabId } from './skill-links';
import { useFindablePanels } from './use-findable-panels';
import { useLocationHash } from './use-location-hash';
import styles from './flow-explorer.module.css';

interface FlowExplorerProps {
  steps: FlowStep[];
  onRamps: OnRamp[];
}

const panelId = (name: string) => `flow-panel-${name}`;

interface Position {
  current: number;
  last: number;
}

function targetIndex(key: string, { current, last }: Position) {
  const moves: Record<string, number> = {
    ArrowRight: current === last ? 0 : current + 1,
    ArrowDown: current === last ? 0 : current + 1,
    ArrowLeft: current === 0 ? last : current - 1,
    ArrowUp: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  };
  return moves[key];
}

// WAI-ARIA APG tabs with automatic activation. The first step is selected
// on the server, and every panel ships in the HTML. The URL hash names the
// selected tab, so a step can be linked to.
export function FlowExplorer({ steps, onRamps }: FlowExplorerProps) {
  const hash = useLocationHash();
  const { step: current, select: selectName } = useFlowSelection();
  const selected = Math.max(
    0,
    steps.findIndex((step) => step.name === current.name),
  );
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const linked = steps.find((step) => `#${flowTabId(step.name)}` === hash);
    if (linked) {
      selectName(linked.name);
    }
  }, [hash, steps, selectName]);

  function show(index: number) {
    const step = steps[index];
    if (!step) {
      return;
    }
    selectName(step.name);
    history.replaceState(null, '', `#${flowTabId(step.name)}`);
  }

  const panels = useFindablePanels({ selected, onFind: show });

  function select(index: number) {
    show(index);
    tabsRef.current[index]?.focus();
  }

  function step(offset: number) {
    show((selected + offset + steps.length) % steps.length);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const next = targetIndex(event.key, {
      current: selected,
      last: steps.length - 1,
    });
    if (next === undefined) {
      return;
    }
    event.preventDefault();
    select(next);
  }

  function selectStep(name: string) {
    select(steps.findIndex((step) => step.name === name));
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.stepper}>
        <button
          type="button"
          aria-label="Previous step"
          className={styles.arrow}
          onClick={() => step(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          aria-label="Next step"
          className={styles.arrow}
          onClick={() => step(1)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className={styles.scroller}>
        <div className={styles.track}>
          <div className={styles.line} aria-hidden="true">
            <div className={styles.pulse} />
          </div>
          <div role="tablist" aria-label="Main flow" className={styles.rail}>
            {steps.map((step, index) => (
              <button
                key={step.name}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={flowTabId(step.name)}
                aria-selected={index === selected}
                aria-controls={panelId(step.name)}
                tabIndex={index === selected ? 0 : -1}
                className={styles.tab}
                onClick={() => select(index)}
                onKeyDown={onKeyDown}
              >
                <span className={styles.dot} aria-hidden="true" data-done={index < selected} />
                <span className={styles.name}>{step.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.panels}>
        {steps.map((step, index) => (
          <div
            key={step.name}
            ref={(node) => {
              panels.current[index] = node;
            }}
            role="tabpanel"
            id={panelId(step.name)}
            aria-labelledby={flowTabId(step.name)}
            tabIndex={index === selected ? 0 : undefined}
            hidden={index !== selected}
            className={styles.panel}
          >
            <FlowPanel step={step} position={index + 1} total={steps.length} />
          </div>
        ))}
      </div>
      <OnRampList
        onRamps={onRamps}
        stepHref={(name) => `#${flowTabId(name)}`}
        onSelectStep={selectStep}
      />
    </div>
  );
}
