import styles from "./StatusPill.module.css";

export type StatusTone = "success" | "warning";

export function StatusPill({ tone, children }: { tone: StatusTone; children: string }) {
  return (
    <span className={`${styles.pill} ${styles[tone]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </span>
  );
}
