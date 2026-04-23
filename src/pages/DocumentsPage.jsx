import { SectionPanel } from "../components/inner/SectionPanel";
import { StatusBadge } from "../components/inner/StatusBadge";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { documentGroups } from "./pageContent";

export function DocumentsPage() {
  return (
    <PageShell
      eyebrow="Documents"
      title="Reports, checklists, and publication artifacts"
      intro="The SmartOps document repository organizes core academic submissions and supporting materials into clear, reviewer-friendly categories."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Repository type</span>
            <span className={styles.metaValue}>Google Drive-backed document access</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Primary use</span>
            <span className={styles.metaValue}>Assessment, publication review, and project evidence</span>
          </li>
        </ul>
      }
    >
      <div className={styles.stack}>
        {documentGroups.map((group) => (
          <SectionPanel key={group.title} eyebrow={group.title} title={group.title} intro={group.intro}>
            <div className={styles.documentGrid}>
              {group.items.map((item) => (
                <article key={item.title} className={styles.documentCard}>
                  <div className={styles.linkRow}>
                    <StatusBadge status={item.status} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <div className={styles.linkRow}>
                    <a
                      className={styles.actionLink}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.title}
                    >
                      {item.status === "Folder" ? "Open folder" : "View document"}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </SectionPanel>
        ))}
      </div>
    </PageShell>
  );
}
