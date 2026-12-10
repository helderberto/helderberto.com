'use client';

import { Prism } from '@/lib/prismjs';
import { useEffect, useRef, useState } from 'react';
import styles from './code-block.module.css';

interface CodeBlockProps {
  className?: string;
  children: React.ReactNode;
}

export function CodeBlock({ children, className }: CodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current && codeRef.current.parentElement) {
      Prism.highlightElement(codeRef.current);
    }
  }, [children]);

  useEffect(() => () => clearTimeout(resetTimerRef.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(codeRef.current?.textContent ?? '');
      setCopied(true);
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (!className) {
    const isBlock = typeof children === 'string' && children.includes('\n');
    if (!isBlock) {
      return <code className={styles.inlineCode}>{children}</code>;
    }
  }

  const label = className?.match(/(?:^|\s)lang-(\S+)/)?.[1];
  const language = (className ?? 'plaintext').replace(/^lang-/, '').replace(/^language-/, '');

  return (
    <div className={styles.codeBlockContainer}>
      <div className={styles.toolbar}>
        {label && <span className={styles.codeLabel}>{label}</span>}
        <button
          type="button"
          className={styles.copyButton}
          aria-label="Copy code"
          data-copied={copied ? 'true' : undefined}
          onClick={copy}
        >
          <span className={styles.copyLabel}>Copy</span>
          <span className={styles.copyCheck} aria-hidden="true">
            ✓
          </span>
        </button>
        <span role="status" className="sr-only">
          {copied ? 'Copied' : ''}
        </span>
      </div>
      <pre className={styles.pre} suppressHydrationWarning>
        <code ref={codeRef} className={`language-${language}`} suppressHydrationWarning>
          {children}
        </code>
      </pre>
    </div>
  );
}
