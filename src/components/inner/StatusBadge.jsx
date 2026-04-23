import styles from "./InnerPage.module.css";

export function StatusBadge({ status }) {
  const normalized = status.toLowerCase().replace(/\s+/g, "");

  return <span className={`${styles.statusBadge} ${styles[normalized]}`}>{status}</span>;
}
