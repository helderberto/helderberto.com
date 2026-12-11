import type { AboutFact } from './about-facts';
import styles from './facts.module.css';

interface FactsProps {
  facts: AboutFact[];
}

export function Facts({ facts }: Readonly<FactsProps>) {
  return (
    <ul className={styles.facts} aria-label="Facts">
      {facts.map((fact) => (
        <li key={fact.label} className={styles.fact}>
          <span className={styles.value}>{fact.value}</span>
          <span className={styles.label}>{fact.label}</span>
        </li>
      ))}
    </ul>
  );
}
