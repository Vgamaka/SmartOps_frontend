import styles from "./InnerPage.module.css";

export function InfoCard({ eyebrow, title, body, children }) {
  return (
    <article className={styles.infoCard}>
      {eyebrow ? <span className={styles.cardEyebrow}>{eyebrow}</span> : null}
      {title ? <h3>{title}</h3> : null}
      {body ? <p>{body}</p> : null}
      {children}
    </article>
  );
}
