'use client';

import { Check, LinkIcon } from '@/lib/lucide-react';
import { useEffect, useRef, useState } from 'react';
import styles from './copy-link-button.module.css';

const RESET_MS = 2000;

export function CopyLinkButton() {
  const resetTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => clearTimeout(resetTimerRef.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => setCopied(false), RESET_MS);
    } catch {
      setCopied(false);
    }
  }

  const Icon = copied ? Check : LinkIcon;

  return (
    <>
      <button type="button" className={styles.button} onClick={copy}>
        <Icon className={styles.icon} aria-hidden="true" />
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Link copied' : ''}
      </span>
    </>
  );
}
