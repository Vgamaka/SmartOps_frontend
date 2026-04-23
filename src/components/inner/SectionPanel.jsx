import styles from "./InnerPage.module.css";

export function SectionPanel({ eyebrow, title, intro, children }) {
  return (
    <section className={styles.sectionPanel}>
      {(eyebrow || title || intro) && (
        <header className={styles.sectionHeader}>
          {eyebrow ? <p className={styles.sectionEyebrow}>{eyebrow}</p> : null}
          {title ? <h2>{title}</h2> : null}
          {intro ? <p>{intro}</p> : null}
        </header>
      )}
      {children}
    </section>
  );
}
