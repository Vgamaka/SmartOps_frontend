import { SectionPanel } from "../components/inner/SectionPanel";
import { StatusBadge } from "../components/inner/StatusBadge";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { publicationMeta } from "./pageContent";

export function PublicationPage() {
  return (
    <PageShell
      eyebrow="Publication"
      title="Publication status and conference submission details"
      intro="This page summarizes the SmartOps paper, its submission status, and the conference context associated with the current publication pathway."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Status</span>
            <span className={styles.metaValue}>Submitted to eSmarTA 2026</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Publication goal</span>
            <span className={styles.metaValue}>
              IEEE Xplore with indexing targets in Scopus and EI Compendex
            </span>
          </li>
        </ul>
      }
    >
      <div className={styles.stack}>
        <SectionPanel
          eyebrow="Paper Status"
          title="SmartOps: An AI-Driven Autonomous Framework for Resilient Cloud-Based ERP Systems on Kubernetes"
          intro="The SmartOps paper is positioned as a publication-facing representation of the project's contribution to autonomous resilience in cloud-native ERP systems."
        >
          <div className={styles.publicationGrid}>
            <article className={styles.documentCard}>
              <div className={styles.linkRow}>
                <StatusBadge status="Submitted to eSmarTA 2026" />
              </div>
              <h3>Research paper access</h3>
              <p>
                Open the current paper submission prepared for conference review and publication
                assessment.
              </p>
              <a
                className={styles.actionLink}
                href="https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                Research Paper
              </a>
            </article>

            <article className={styles.documentCard}>
              <span className={styles.cardEyebrow}>Conference website</span>
              <h3>
                The 6th International Conference on Emerging Smart Technologies and Applications
                (eSmarTA-2026)
              </h3>
              <p>
                Hybrid conference aligned with emerging intelligent systems, smart applications,
                and research-driven technological innovation.
              </p>
              <a
                className={styles.ghostLink}
                href="https://esmarta.yostr.org/"
                target="_blank"
                rel="noreferrer"
              >
                Conference Website
              </a>
            </article>
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Conference Details"
          title="Conference timeline and publication targets"
          intro="Key conference milestones and publication expectations relevant to the SmartOps submission are summarized below."
        >
          <ul className={styles.metaList}>
            {publicationMeta.map((item) => (
              <li key={item.label} className={styles.metaItem}>
                <span className={styles.metaLabel}>{item.label}</span>
                <span className={styles.metaValue}>{item.value}</span>
              </li>
            ))}
          </ul>
        </SectionPanel>
      </div>
    </PageShell>
  );
}
