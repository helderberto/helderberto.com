'use client';

import { Check, Copy } from '@/lib/lucide-react';
import { useEffect, useRef, useState } from 'react';
import styles from './copy-command.module.css';

interface CopyCommandProps {
  command: string;
  label: string;
}

export function CopyCommand({ command, label }: CopyCommandProps) {
  const resetTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => clearTimeout(resetTimerRef.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.command}>
      <code className={styles.code}>{command}</code>
      <button type="button" className={styles.button} aria-label={`Copy ${label}`} onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  );
}
