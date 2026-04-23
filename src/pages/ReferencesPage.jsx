import { SectionPanel } from "../components/inner/SectionPanel";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { referenceGroups } from "./pageContent";

export function ReferencesPage() {
  return (
    <PageShell
      eyebrow="References"
      title="Core references and platform sources"
      intro="This page groups the main technical and conceptual references behind SmartOps in a clean format suited for academic portfolios and reviewer-oriented browsing."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Reference style</span>
            <span className={styles.metaValue}>Grouped, concise, and web-friendly rather than overloaded raw citations</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Coverage</span>
            <span className={styles.metaValue}>Platforms, observability, chaos engineering, and autonomic computing foundations</span>
          </li>
        </ul>
      }
    >
      <div className={styles.stack}>
        {referenceGroups.map((group) => (
          <SectionPanel key={group.title} eyebrow="Reference Group" title={group.title}>
            <div className={styles.referenceGrid}>
              {group.items.map((item) => (
                <article key={item.title} className={styles.referenceItem}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <a className={styles.ghostLink} href={item.href} target="_blank" rel="noreferrer">
                    Open reference
                  </a>
                </article>
              ))}
            </div>
          </SectionPanel>
        ))}
      </div>
    </PageShell>
  );
}
