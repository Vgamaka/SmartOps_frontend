import { SectionPanel } from "../components/inner/SectionPanel";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { supervisors, teamMembers } from "./pageContent";

function ProfileCard({ person, type }) {
  return (
    <article className={styles.profileCard}>
      <div className={styles.avatar}>
        {person.image ? (
          <img src={person.image} alt={person.name} className={styles.avatarImage} />
        ) : (
          person.initials
        )}
      </div>
      <div className={styles.profileMeta}>
        <span className={styles.cardEyebrow}>{type}</span>
        <h3>{person.name}</h3>
        <span className={styles.profileRole}>{person.role}</span>
      </div>
      <p>{person.affiliation}</p>
      <a className={styles.ghostLink} href={`mailto:${person.email}`}>
        {person.email}
      </a>
      {person.github || person.linkedin ? (
        <div className={styles.profileLinks}>
          {person.github ? (
            <a className={styles.actionLink} href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : null}
          {person.linkedin ? (
            <a className={styles.ghostLink} href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="The SmartOps research team and academic supervision"
      intro="SmartOps is developed by a four-member final-year research team under academic supervision within the Sri Lanka Institute of Information Technology."
      aside={
        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Institution</span>
            <span className={styles.metaValue}>Sri Lanka Institute of Information Technology, Malabe, Sri Lanka</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Discipline</span>
            <span className={styles.metaValue}>Software Engineering and Computer Science</span>
          </li>
        </ul>
      }
    >
      <div className={styles.stack}>
        <SectionPanel
          eyebrow="Research Team"
          title="Student team"
          intro="Each member contributes to a specific part of the SmartOps architecture, from AI reasoning to policy design and deployment evaluation."
        >
          <div className={styles.profileGrid}>
            {teamMembers.map((member) => (
              <ProfileCard key={member.email} person={member} type="Team member" />
            ))}
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Academic Guidance"
          title="Supervisor and co-supervisor"
          intro="The project is guided by academic staff with expertise in computing, software engineering, and research-led technical supervision."
        >
          <div className={styles.twoColumn}>
            {supervisors.map((person) => (
              <ProfileCard key={person.email} person={person} type={person.role} />
            ))}
          </div>
        </SectionPanel>
      </div>
    </PageShell>
  );
}
