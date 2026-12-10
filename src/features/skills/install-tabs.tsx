'use client';

import { useId, useRef, useState } from 'react';
import { CopyCommand } from './copy-command';
import { InlineCode } from './inline-code';
import type { InstallOption } from './install-options';
import styles from './install-tabs.module.css';

interface InstallTabsProps {
  options: InstallOption[];
}

function targetIndex(key: string, { current, last }: { current: number; last: number }) {
  const moves: Record<string, number> = {
    ArrowRight: current === last ? 0 : current + 1,
    ArrowLeft: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  };
  return moves[key];
}

export function InstallTabs({ options }: InstallTabsProps) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const option = options[selected];

  function onKeyDown(event: React.KeyboardEvent) {
    const next = targetIndex(event.key, { current: selected, last: options.length - 1 });
    if (next === undefined) {
      return;
    }
    event.preventDefault();
    setSelected(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <div className={styles.install}>
      <div role="tablist" aria-label="Install for" className={styles.tabs}>
        {options.map((candidate, index) => (
          <button
            key={candidate.agent}
            ref={(node) => {
              tabsRef.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === selected}
            aria-controls={`${id}-panel`}
            tabIndex={index === selected ? 0 : -1}
            className={styles.tab}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
          >
            {candidate.agent}
          </button>
        ))}
      </div>
      {option && (
        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${selected}`}
          className={styles.panel}
        >
          {option.commands.map((command, index) => (
            <CopyCommand
              key={command}
              command={command}
              label={
                option.commands.length > 1 ? `install command ${index + 1}` : 'install command'
              }
            />
          ))}
          {option.note && (
            <p className={styles.note}>
              <InlineCode text={option.note} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}
