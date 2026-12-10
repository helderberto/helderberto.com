import { EmptyState, PageFrame } from '@/components';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <PageFrame>
      <div className={styles.body}>
        <EmptyState message="This page could not be found" />
        <p>
          <Link href="/">Back to home</Link>
        </p>
      </div>
    </PageFrame>
  );
}
