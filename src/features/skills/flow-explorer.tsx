'use client';

import { useRef, useState } from 'react';
import { FlowPanel } from './flow-panel';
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
  const [seenHash, setSeenHash] = useState('');
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  if (hash !== seenHash) {
    setSeenHash(hash);
    const linked = steps.findIndex((step) => `#${flowTabId(step.name)}` === hash);
    if (linked !== -1) {
      setSelected(linked);
    }
  }

  function show(index: number) {
    const step = steps[index];
    if (!step) {
      return;
    }
    setSelected(index);
    history.replaceState(null, '', `#${flowTabId(step.name)}`);
  }

  const panels = useFindablePanels({ selected, onFind: show });

  function select(index: number) {
    show(index);
    tabsRef.current[index]?.focus();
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
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.name}>{step.name}</span>
            <span className={styles.phase}>{step.phase}</span>
          </button>
        ))}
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
            <FlowPanel step={step} />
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
