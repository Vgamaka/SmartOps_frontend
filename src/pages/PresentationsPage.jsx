import { SectionPanel } from "../components/inner/SectionPanel";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { presentationItems } from "./pageContent";

export function PresentationPage() {
  return (
    <PageShell
      eyebrow="Presentations"
      title="Proposal, progress, and final presentation material"
      intro="Presentation artifacts are organized here for quick review by lecturers, panel members, and external academic audiences."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Format</span>
            <span className={styles.metaValue}>Slide decks and folder-based presentation assets</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Audience</span>
            <span className={styles.metaValue}>Proposal review panels, progress evaluators, and final VIVA examiners</span>
          </li>
        </ul>
      }
    >
      <SectionPanel
        eyebrow="Presentation Library"
        title="Presentation assets"
        intro="Each card links directly to the relevant presentation resource and keeps the material easy to access during review cycles."
      >
        <div className={styles.presentationGrid}>
          {presentationItems.map((item) => (
            <article key={item.title} className={styles.documentCard}>
              <span className={styles.cardEyebrow}>Presentation</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className={styles.linkRow}>
                <a className={styles.actionLink} href={item.href} target="_blank" rel="noreferrer">
                  View presentation
                </a>
                <a className={styles.ghostLink} href={item.href} target="_blank" rel="noreferrer">
                  Download file
                </a>
              </div>
            </article>
          ))}
        </div>
      </SectionPanel>
    </PageShell>
  );
}
