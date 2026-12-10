import styles from './page-frame.module.css';

interface PageFrameProps {
  children: React.ReactNode;
  corners?: boolean;
  className?: string;
}

export function PageFrame({ children, corners = false, className }: Readonly<PageFrameProps>) {
  return (
    <div className={className ? `${styles.frame} ${className}` : styles.frame}>
      {corners && (
        <>
          <span className={`${styles.corner} ${styles.left}`} aria-hidden="true">
            +
          </span>
          <span className={`${styles.corner} ${styles.right}`} aria-hidden="true">
            +
          </span>
        </>
      )}
      {children}
    </div>
  );
}
