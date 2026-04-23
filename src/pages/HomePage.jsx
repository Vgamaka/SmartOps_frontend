import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

const highlightCards = [
  { title: "Submitted to eSmarTA 2026", body: "Positioned for academic review with a clean, publication-ready research narrative." },
  { title: "MTTR improvement: approximately 30-40%", body: "Focused on reducing recovery time by accelerating detection, diagnosis, and governed response." },
  { title: "AI-driven closed-loop pipeline", body: "Unifies anomaly detection, root cause analysis, decision-making, remediation, and verification." },
  { title: "Kubernetes-native remediation", body: "Designed around cloud-native controls for resilient ERP operations on Kubernetes." },
  { title: "4-member research team", body: "Structured for collaborative delivery across architecture, experimentation, evaluation, and documentation." },
];

const overviewCards = [
  {
    label: "Research value",
    title: "Autonomous resilience for enterprise-critical workloads",
    body: "SmartOps addresses the operational fragility of cloud-based ERP platforms by turning reactive maintenance into governed, continuous resilience operations.",
  },
  {
    label: "Core capability",
    title: "Closed-loop intelligence instead of disconnected tools",
    body: "Rather than stopping at alerts, the framework connects anomaly detection, diagnosis, policy-aware decisions, remediation, and validation into one operational lifecycle.",
  },
  {
    label: "Cloud-native fit",
    title: "Built for resilient cloud-based ERP systems on Kubernetes",
    body: "The framework is shaped for Kubernetes-native execution where scale, orchestration complexity, and service interdependence require fast but trustworthy recovery actions.",
  },
];

const contributions = [
  {
    title: "Reduce manual intervention",
    body: "Move operators from repetitive firefighting toward supervised governance by automating routine detection and recovery pathways.",
  },
  {
    title: "Improve operational resilience",
    body: "Shorten disruption windows and improve service continuity through faster, verification-aware response cycles.",
  },
  {
    title: "Support governed self-healing",
    body: "Keep autonomy accountable through policy-driven governance and explicit verification before declaring recovery complete.",
  },
];

const pipelineSteps = [
  {
    step: "Detect",
    title: "Anomaly detection",
    body: "Surface deviations across application, infrastructure, and runtime behavior before they escalate into prolonged ERP disruption.",
  },
  {
    step: "Diagnose",
    title: "Root cause analysis",
    body: "Interpret signals and correlate events to distinguish symptomatic noise from the failure source that actually needs action.",
  },
  {
    step: "Decide",
    title: "Policy-driven governance",
    body: "Apply governed decision logic so remediation choices align with reliability constraints, operational rules, and recovery intent.",
  },
  {
    step: "Act",
    title: "Automated remediation",
    body: "Execute Kubernetes-native recovery steps that reduce response lag while preserving consistency and control.",
  },
  {
    step: "Verify",
    title: "Verification-aware recovery",
    body: "Confirm that the system has genuinely recovered and that the corrective action improved health rather than masking the issue.",
  },
];

const previewSections = [
  {
    kicker: "Project scope preview",
    title: "Research framing, objectives, and solution boundaries",
    body: "Explore the problem definition, research objectives, and how SmartOps positions autonomous resilience within governed cloud ERP operations.",
    to: "/project-scope",
    cta: "Explore Project Scope",
  },
  {
    kicker: "Milestones preview",
    title: "Phased academic delivery and evaluation checkpoints",
    body: "Track proposal reviews, progress milestones, implementation phases, and final presentation readiness.",
    to: "/milestones",
    cta: "View milestones",
  },
  {
    kicker: "Publication preview",
    title: "Paper, abstract, and publication pathway",
    body: "Review the publication-facing summary of SmartOps and access the research narrative in a reviewer-friendly format.",
    to: "/publication",
    cta: "Open publication",
  },
];

const teamPreview = [
  "4-member final-year research team",
  "Focused on AI operations, resilience engineering, and cloud-native systems",
  "Structured for academic delivery, evidence collection, and publication readiness",
];

const contactChannels = [
  { label: "Contact Team", to: "/contact", description: "Reach the project team and access future academic contact details." },
  { label: "Download Paper", href: "https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing", description: "Open the current paper submission directly from the homepage." },
];

function ParticleField() {
  return (
    <div className={styles.particleField} aria-hidden="true">
      {Array.from({ length: 14 }).map((_, index) => (
        <span key={index} className={styles.particle} />
      ))}
    </div>
  );
}

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <ParticleField />

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Final-Year Research Project</p>
            <h1>SmartOps</h1>
            <h2 className={styles.subtitle}>
              SmartOps: An AI-Driven Autonomous Framework for Resilient Cloud-Based ERP Systems on
              Kubernetes
            </h2>
            <p className={styles.lead}>
              SmartOps is an AI-driven autonomous framework designed to enhance the resilience of
              cloud-based ERP systems deployed on Kubernetes. It integrates anomaly detection, root
              cause analysis, policy-driven decision-making, automated remediation, and verification
              into a unified closed-loop operational pipeline for governed self-healing.
            </p>
            <div className={styles.actions}>
              <Link to="/publication" className={styles.primaryAction}>
                View Research
              </Link>
              <Link to="/project-scope" className={styles.secondaryAction}>
                Explore Project Scope
              </Link>
              <a
                href="https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing"
                className={styles.secondaryAction}
                target="_blank"
                rel="noreferrer"
              >
                Download Paper
              </a>
              <Link to="/contact" className={styles.secondaryAction}>
                Contact Team
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroRing} />
            <div className={styles.heroGrid} />

            <div className={styles.signalPanel}>
              <span>Closed-loop resilience core</span>
              <h2>Governed autonomy for cloud ERP resilience</h2>
              <p>
                Detect -&gt; Diagnose -&gt; Decide -&gt; Act -&gt; Verify across resilient
                cloud-based ERP systems on Kubernetes.
              </p>
            </div>

            <div className={styles.telemetryCard}>
              <strong>Operational emphasis</strong>
              <p>Resilience, governed automation, and verification-aware recovery.</p>
            </div>

            <div className={styles.metricStrip}>
              <article>
                <strong>30-40%</strong>
                <span>Estimated MTTR improvement target</span>
              </article>
              <article>
                <strong>AI</strong>
                <span>Driven diagnosis and decision support</span>
              </article>
              <article>
                <strong>K8s</strong>
                <span>Kubernetes-native remediation model</span>
              </article>
            </div>
          </div>
        </div>

        <div className={styles.highlightGrid}>
          {highlightCards.map((card) => (
            <article key={card.title} className={styles.highlightCard}>
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionKicker}>Project overview</p>
          <h2>Why SmartOps matters for modern ERP resilience</h2>
          <p>
            Cloud ERP platforms are operationally complex, business-critical, and increasingly
            dependent on Kubernetes-native infrastructure. SmartOps reframes resilience as an
            intelligent operational loop rather than a collection of isolated observability tools.
          </p>
        </div>

        <div className={styles.overviewGrid}>
          {overviewCards.map((card) => (
            <article key={card.title} className={styles.overviewCard}>
              <span>{card.label}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.splitSection}>
          <div className={styles.splitCopy}>
            <p className={styles.sectionKicker}>Key contributions</p>
            <h2>Academic rigor with operational relevance</h2>
          <p>
            The framework aims to reduce manual intervention, improve operational resilience, and
            support governed self-healing in cloud-native enterprise systems. That makes SmartOps
            relevant to lecturers, examiners, reviewers, students, and industry-facing audiences.
          </p>
        </div>

          <div className={styles.contributionList}>
            {contributions.map((item) => (
              <article key={item.title} className={styles.contributionItem}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.pipelineSection}`}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionKicker}>Closed-loop pipeline</p>
          <h2>Detect -&gt; Diagnose -&gt; Decide -&gt; Act -&gt; Verify</h2>
          <p>
            SmartOps integrates anomaly detection, root cause analysis, policy-driven governance,
            automated remediation, and verification-aware recovery into a single operational
            pipeline.
          </p>
        </div>

        <div className={styles.pipelineGrid}>
          {pipelineSteps.map((item) => (
            <article key={item.step} className={styles.pipelineCard}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionKicker}>Portfolio previews</p>
          <h2>Explore the surrounding research story</h2>
          <p>
            The homepage introduces the core research value while the inner pages hold the detailed
            academic narrative, milestones, publication context, and contact pathways in a more
            structured research portfolio format.
          </p>
        </div>

        <div className={styles.previewGrid}>
          {previewSections.map((section) => (
            <article key={section.title} className={styles.previewCard}>
              <span>{section.kicker}</span>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
              <Link to={section.to}>{section.cta}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.bottomGrid}>
          <article className={styles.bottomPanel}>
            <p className={styles.sectionKicker}>Quick team preview</p>
            <h2>Research delivered by a focused 4-member team</h2>
            <ul className={styles.teamList}>
              {teamPreview.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to="/about" className={styles.inlineLink}>
              Meet the team
            </Link>
          </article>

          <article className={styles.bottomPanel}>
            <p className={styles.sectionKicker}>Contact preview</p>
            <h2>Access the paper or connect with the team</h2>
            <div className={styles.contactStack}>
              {contactChannels.map((item) =>
                item.to ? (
                  <Link key={item.label} to={item.to} className={styles.contactCard}>
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className={styles.contactCard}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                  </a>
                ),
              )}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
