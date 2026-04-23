import { SectionPanel } from "../components/inner/SectionPanel";
import { StatusBadge } from "../components/inner/StatusBadge";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { milestoneItems } from "./pageContent";

export function MilestonesPage() {
  return (
    <PageShell
      eyebrow="Milestones"
      title="Academic delivery timeline and SmartOps project checkpoints"
      intro="This timeline captures the project's progression from ideation and registration through reports, presentations, publication preparation, and final evaluation."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Delivery style</span>
            <span className={styles.metaValue}>Research-led phased execution</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Current emphasis</span>
            <span className={styles.metaValue}>
              Paper submission, final reports, and website completion
            </span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Final stage</span>
            <span className={styles.metaValue}>Presentation, VIVA, and project wrap-up</span>
          </li>
        </ul>
      }
    >
      <SectionPanel
        eyebrow="Timeline"
        title="Milestone timeline"
        intro="Statuses indicate whether each deliverable is completed, in progress, or scheduled as an upcoming academic milestone."
      >
        <div className={styles.timelineList}>
          {milestoneItems.map((item) => (
            <article key={`${item.title}-${item.date}`} className={styles.timelineCard}>
              <div className={styles.timelineDate}>{item.date}</div>
              <div className={styles.timelineBody}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <StatusBadge status={item.status} />
            </article>
          ))}
        </div>
      </SectionPanel>
    </PageShell>
  );
}
