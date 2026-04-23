import { InfoCard } from "../components/inner/InfoCard";
import { SectionPanel } from "../components/inner/SectionPanel";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";
import { methodologySteps, objectiveItems, scopeThemes, technologies } from "./pageContent";

export function ProjectScopePage() {
  return (
    <PageShell
      eyebrow="Project Scope"
      title="SmartOps research scope, methodology, and technical foundation"
      intro="This page summarizes the academic grounding of SmartOps, the operational gap it addresses, the intended methodology, and the technology stack that supports its closed-loop resilience vision."
      aside={
        <div className={styles.stack}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Research focus</span>
            <span className={styles.metaValue}>Resilient cloud-based ERP systems on Kubernetes</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Core pipeline</span>
            <span className={styles.metaValue}>Detect -&gt; Diagnose -&gt; Decide -&gt; Act -&gt; Verify</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Primary aim</span>
            <span className={styles.metaValue}>Governed AI-driven self-healing with verification-aware recovery</span>
          </div>
        </div>
      }
    >
      <div className={styles.stack}>
        <SectionPanel
          eyebrow="Literature Survey"
          title="Literature Survey"
          intro="The SmartOps project draws on several converging themes across cloud-native enterprise systems, observability, intelligent operations, and agent-oriented orchestration."
        >
          <div className={styles.twoColumn}>
            {scopeThemes.map((theme) => (
              <InfoCard key={theme.title} title={theme.title} body={theme.body} />
            ))}
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Research Gap"
          title="Research Gap"
          intro="The gap addressed by SmartOps lies between visibility and autonomous, policy-aware resilience operations."
        >
          <InfoCard
            title="Why current observability remains incomplete"
            body="Traditional observability tools such as Prometheus, Grafana, and Kubernetes probes are largely reactive and threshold-based. They provide visibility but not a complete intelligent loop for diagnosis, policy-governed recovery, execution, and verification in complex ERP environments."
          />
        </SectionPanel>

        <SectionPanel
          eyebrow="Research Problem"
          title="Research Problem"
          intro="ERP systems operating on Kubernetes are business-critical yet operationally fragile when incidents require fast, context-aware, and governed recovery."
        >
          <InfoCard
            title="Problem statement"
            body="Complex ERP workloads can experience cascading issues across services, runtime components, and infrastructure layers. Existing tooling offers monitoring and alerting, but it does not close the loop from anomaly detection to diagnosis, adaptive remediation, and post-action verification in a unified and governed framework."
          />
        </SectionPanel>

        <SectionPanel
          eyebrow="Research Objectives"
          title="Research Objectives"
          intro="The project objectives are framed to balance academic novelty with practical operational value in cloud-native enterprise systems."
        >
          <div className={styles.infoCard}>
            <ul className={styles.cleanList}>
              {objectiveItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Methodology"
          title="Methodology"
          intro="SmartOps follows a closed-loop operational methodology that treats resilience as a governed cycle of sensing, reasoning, action, and validation."
        >
          <div className={styles.stack}>
            <InfoCard
              title="Methodology narrative"
              body="The SmartOps methodology combines observability-driven sensing, AI-supported diagnosis, policy-based decision-making, automated remediation, and post-action verification into a unified resilience loop. Rather than treating alerts as the final output, the framework treats them as the starting point for reasoning over cloud-native ERP behavior, selecting safe recovery actions, and validating whether those actions actually restored system health."
            />

            <div className={styles.pipelineSteps}>
              {methodologySteps.map((item) => (
                <div key={item.step} className={styles.stepRow}>
                  <span className={styles.stepTag}>{item.step}</span>
                  <div className={styles.stepContent}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.architecturePanel}>
              <h2 className={styles.visualHeading}>Detect -&gt; Diagnose -&gt; Decide -&gt; Act -&gt; Verify</h2>
              <div className={styles.visualFlow}>
                <div className={styles.scopeVisualGrid}>
                  {methodologySteps.map((item) => (
                    <div key={item.step} className={styles.flowNode}>
                      <span className={styles.cardEyebrow}>{item.step}</span>
                      <strong>{item.title}</strong>
                      <span>{item.body}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.visualLegend}>
                <span className={styles.legendPill}>Observability input</span>
                <span className={styles.legendPill}>AI-assisted reasoning</span>
                <span className={styles.legendPill}>Policy-driven governance</span>
                <span className={styles.legendPill}>Verification-aware recovery</span>
              </div>
            </div>
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Technologies Used"
          title="Technologies Used"
          intro="The SmartOps stack combines cloud-native infrastructure, observability tooling, AI frameworks, workflow automation, and ERP evaluation support."
        >
          <div className={styles.fourColumn}>
            {technologies.map((tech) => (
              <div key={tech} className={styles.metaItem}>
                <span className={styles.metaValue}>{tech}</span>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </PageShell>
  );
}
