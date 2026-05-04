import peirisImage from "../assets/team/peiris.jpg";
import gunarathneImage from "../assets/team/gunarathne.jpg";
import dissanayakeImage from "../assets/team/dissanayake.jpg";
import kulathungaImage from "../assets/team/kulathunga.jpg";
import jeewakaPereraImage from "../assets/team/jeewaka-perera.jpg";
import thiliniJayalathImage from "../assets/team/thilini-jayalath.jpeg";

export const scopeThemes = [
  {
    title: "ERP systems in cloud-native environments",
    body: "Modern ERP platforms increasingly operate across distributed cloud-native stacks where service coupling, tenancy, scaling, and upgrade pressure make resilience an operational priority rather than a secondary concern.",
  },
  {
    title: "Kubernetes orchestration and operational challenges",
    body: "Kubernetes delivers portability and orchestration power, yet introduces layered runtime behavior, complex dependency chains, and failure propagation patterns that are difficult to interpret in ERP-heavy production environments.",
  },
  {
    title: "AI in cloud and infrastructure management",
    body: "Recent research in AIOps and intelligent infrastructure management shows strong potential for improving signal interpretation, anomaly detection, and faster response, especially where operational telemetry exceeds human processing capacity.",
  },
  {
    title: "Agentic architectures and distributed AI for orchestration",
    body: "Agent-oriented control models and distributed AI orchestration patterns suggest a practical path toward autonomous yet governed recovery loops, where specialized decision units can reason over telemetry and coordinated action plans.",
  },
];

export const objectiveItems = [
  "Build an AI-driven closed-loop resilience framework for ERP workloads on Kubernetes.",
  "Enable predictive anomaly detection and root cause analysis.",
  "Support policy-based, adaptive remediation workflows.",
  "Ensure modularity and extensibility for AI agents.",
  "Improve operational resilience and reduce mean time to recovery.",
];

export const methodologySteps = [
  {
    step: "Detect",
    title: "Collect and interpret operational signals",
    body: "SmartOps continuously ingests observability data from ERP services, runtime metrics, traces, and alerts to identify abnormal states before they become sustained service incidents.",
  },
  {
    step: "Diagnose",
    title: "Perform context-aware root cause analysis",
    body: "The framework correlates telemetry, deployment context, and system dependencies to infer why the anomaly occurred and which subsystem is most likely responsible.",
  },
  {
    step: "Decide",
    title: "Apply policy-governed decision logic",
    body: "Recovery candidates are filtered through policies, safety rules, and confidence-aware reasoning so that autonomous behavior remains explainable and governed.",
  },
  {
    step: "Act",
    title: "Execute adaptive remediation workflows",
    body: "Selected actions are applied through Kubernetes-native operations such as restart, rollback, scale adjustment, isolation, or workflow-driven recovery procedures.",
  },
  {
    step: "Verify",
    title: "Validate whether recovery was effective",
    body: "Post-remediation verification checks confirm whether service health improved, whether the underlying issue was resolved, and whether the system can safely return to normal operation.",
  },
];

export const technologies = [
  "Kubernetes",
  "Prometheus",
  "Grafana",
  "Alertmanager",
  "OpenTelemetry",
  "Tempo",
  "Python",
  "Go",
  "TensorFlow",
  "PyTorch",
  "GitHub Actions",
  "Helm",
  "Kafka / RabbitMQ",
  "Policy Engine / DSL",
  "ERP Simulator",
  "Odoo",
];

export const milestoneItems = [
  { title: "Brainstorming workshop", date: "25 Mar", status: "Completed", body: "Initial ideation session to shape the SmartOps research direction and delivery scope." },
  { title: "Group registration", date: "25 Mar", status: "Completed", body: "Formal registration of the research team within the university project workflow." },
  { title: "Topic Assessment Form (TAF)", date: "26 May", status: "Completed", body: "Submission of the approved topic framing and early research positioning document." },
  { title: "Project charter", date: "26 May", status: "Completed", body: "Definition of responsibilities, project expectations, and operational planning baseline." },
  { title: "Proposal reports (draft)", date: "30 June - 16 July", status: "Completed", body: "Draft proposal writing cycle covering background, problem framing, and proposed methodology." },
  { title: "Proposal presentation", date: "23 July", status: "Completed", body: "Formal proposal presentation to communicate problem significance and planned solution approach." },
  { title: "Proposal reports (final-for marking)", date: "15 Aug", status: "Completed", body: "Final proposal package refined and submitted for academic evaluation." },
  { title: "Progress Presentation I", date: "8-12 Sep", status: "Completed", body: "First progress checkpoint presenting implementation direction and early research outcomes." },
  { title: "Check List I", date: "19 Sep", status: "Completed", body: "Supporting academic checklist submission aligned with the first progress review." },
  { title: "Research paper", date: "15-19 Dec", status: "Completed", body: "Conference paper preparation and refinement for external academic submission." },
  { title: "Final reports", date: "March", status: "Completed", body: "Compilation of the final report set, integrating technical results and evaluation evidence." },
  { title: "Progress Presentation II", date: "April", status: "Completed", body: "Second progress review focused on completed implementation and validation maturity." },
  { title: "Check List II", date: "April", status: "Completed", body: "Follow-up checklist submission to support the second review milestone." },
  { title: "Submission of RP - Acceptance notification", date: "May", status: "Upcoming", body: "Research paper decision milestone tied to conference review and acceptance feedback." },
  { title: "Final presentation & VIVA", date: "June", status: "Upcoming", body: "Final defense of the research project, implementation, and evaluation findings." },
  { title: "Project website", date: "June", status: "Completed", body: "Public-facing SmartOps research portfolio documenting the full project lifecycle." },
  { title: "Research logbook", date: "June", status: "In Progress", body: "Ongoing record of meetings, experiments, decisions, and research progress evidence." },
];

export const documentGroups = [
  {
    title: "Reports",
    intro: "Core academic submissions and report artifacts for the SmartOps project lifecycle.",
    items: [
      { title: "TAF", status: "Available", href: "https://drive.google.com/file/d/1d6bMIeshfBo-mNIHFXC77mux8bhI5vWT/view?usp=sharing", body: "Topic Assessment Form documenting the approved project framing and academic direction." },
      { title: "Proposal Report", status: "Available", href: "https://drive.google.com/file/d/1hfHl33PQacKIueUdQckahEgmbLNF4HIb/view?usp=sharing", body: "Proposal report covering the research problem, literature grounding, and planned methodology." },
      { title: "Final Report", status: "Folder", href: "https://drive.google.com/drive/folders/19LR5l8Iz4nBDFVzZjtxVMxfQpDXrxqe8?usp=sharing", body: "Folder containing the final report set and associated deliverables." },
    ],
  },
  {
    title: "Checklists",
    intro: "Supporting formal review submissions aligned with project checkpoints and marking workflows.",
    items: [
      { title: "Checklist Documents", status: "Available", href: "https://drive.google.com/file/d/13_O2RUgP34qmO9NwUG7QMTDT9Qd_cU1v/view?usp=sharing", body: "Checklist submission package supporting progress reviews and academic compliance." },
    ],
  },
  {
    title: "Publications",
    intro: "Publication-facing artifacts prepared for conference review and research dissemination.",
    items: [
      { title: "Research Paper", status: "Available", href: "https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing", body: "Current SmartOps paper submitted for conference consideration." },
    ],
  },
  {
    title: "Project Evidence",
    intro: "Deployment, demonstration, and supporting evidence prepared for project evaluation.",
    items: [
      { title: "Demo Video", status: "Available", href: "https://drive.google.com/file/d/1RhbEjPXBFkjwnv4GYP1X4yZclDhz8Fcc/view?usp=sharing", body: "UI/UX demo video showing the deployed SmartOps website and key project workflows." },
      { title: "Deployment Report", status: "Available", href: "https://drive.google.com/file/d/12EYCZ7nvsN5LcKlJI4LcLY138KxXqRTx/view?usp=sharing", body: "Deployment report documenting the GitHub Pages website deployment and supporting project delivery evidence." },
    ],
  },
];

export const presentationItems = [
  { title: "Proposal Presentation", href: "https://drive.google.com/file/d/18cvTtXJMNYcLNuY0SQT_t3cqhWkeri9f/view?usp=sharing", body: "Proposal deck introducing the problem space, research motivation, and intended framework design." },
  { title: "PP1 Presentation", href: "https://drive.google.com/file/d/1isJ_DucR1t1Ca_AZlz1oZGznIjtCnUBZ/view?usp=sharing", body: "First progress presentation summarizing implementation direction and early findings." },
  { title: "PP2 Presentation", href: "https://drive.google.com/file/d/13MX1u4PtxpNlcn09t9omJxT2kFCKVwuG/view?usp=sharing", body: "Second progress presentation prepared around validation, refinement, and research maturity." },
  { title: "Final Presentation", href: "https://drive.google.com/drive/folders/1JUBC4stH5cmwL4zzLSfBa2aHvpUO7F6E?usp=sharing", body: "Final presentation material for the concluding academic defense and VIVA." },
];

export const publicationMeta = [
  { label: "Conference", value: "The 6th International Conference on Emerging Smart Technologies and Applications (eSmarTA-2026)" },
  { label: "Format", value: "Hybrid conference" },
  { label: "Dates", value: "4-5 August 2026" },
  { label: "Venue", value: "Faculty of Computers and Informatics, Thamar University, Dhamar, Yemen" },
  { label: "Acceptance notification", value: "May 30, 2026" },
  { label: "Camera-ready deadline", value: "June 30, 2026" },
  { label: "Publication target", value: "IEEE Xplore" },
  { label: "Indexing target", value: "Scopus and EI Compendex" },
];

export const teamMembers = [
  {
    initials: "VP",
    name: "P.V.G Peiris",
    image: peirisImage,
    role: "AI Framework Architect & Kubernetes Orchestration",
    affiliation: "Department of Software Engineering and Computer Science, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka",
    email: "it22364388@my.sliit.lk",
    github: "https://github.com/Vgamaka",
    linkedin: "https://www.linkedin.com/in/vihan-gamaka/",
  },
  {
    initials: "CG",
    name: "M.D.C.H Gunarathne",
    image: gunarathneImage,
    role: "Policy Engine Designer",
    affiliation: "Department of Software Engineering and Computer Science, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka",
    email: "it22306104@my.sliit.lk",
    github: "https://github.com/Chethakahenry",
    linkedin: "https://www.linkedin.com/in/chethaka-henry-14079b258/",
  },
  {
    initials: "MD",
    name: "E.G.M Dissanayake",
    image: dissanayakeImage,
    role: "Deployment & Evaluation Engineer",
    affiliation: "Department of Software Engineering and Computer Science, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka",
    email: "it22342744@my.sliit.lk",
    github: "https://github.com/EGManeeshaDissanayake",
    linkedin: "https://www.linkedin.com/in/maneeshadissanayake/",
  },
  {
    initials: "KK",
    name: "K.A.K.M. Kulathunga",
    image: kulathungaImage,
    role: "Lead AI Architect",
    affiliation: "Department of Software Engineering and Computer Science, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka",
    email: "it22915740@my.sliit.lk",
    github: "https://github.com/KaviduMalshan99",
    linkedin: "https://www.linkedin.com/in/kavidumkulathunga/",
  },
];

export const supervisors = [
  {
    initials: "JP",
    name: "Mr. Jeewaka Perera",
    image: jeewakaPereraImage,
    role: "Supervisor",
    affiliation: "Senior Lecturer, Faculty of Computing | Computer Science",
    email: "jeewaka.p@sliit.lk",
  },
  {
    initials: "TJ",
    name: "Ms. Thilini Jayalath",
    image: thiliniJayalathImage,
    role: "Co-supervisor",
    affiliation: "Senior Lecturer, Faculty of Computing | Software Engineering",
    email: "thilini.j@sliit.lk",
  },
];

export const referenceGroups = [
  {
    title: "Core platform documentation",
    items: [
      { title: "Kubernetes documentation", body: "Primary reference for orchestration concepts, workload primitives, controllers, and cluster operations.", href: "https://kubernetes.io/docs/" },
      { title: "Prometheus documentation", body: "Reference for metrics collection, alert rule strategy, and observability instrumentation patterns.", href: "https://prometheus.io/docs/" },
      { title: "Grafana documentation", body: "Dashboarding, visualization, and operator-facing observability workflow reference.", href: "https://grafana.com/docs/" },
      { title: "Alertmanager", body: "Routing, grouping, and notification policy reference for alert handling workflows.", href: "https://prometheus.io/docs/alerting/latest/alertmanager/" },
      { title: "OpenTelemetry", body: "Tracing and telemetry standard reference for distributed systems observability.", href: "https://opentelemetry.io/docs/" },
      { title: "Tempo", body: "Tracing backend reference relevant to distributed performance analysis and failure diagnosis.", href: "https://grafana.com/docs/tempo/latest/" },
      { title: "Odoo", body: "ERP platform reference relevant to SmartOps evaluation and enterprise workflow simulation.", href: "https://www.odoo.com/documentation/" },
    ],
  },
  {
    title: "Resilience and chaos engineering references",
    items: [
      { title: "Chaos Mesh", body: "Chaos engineering platform reference for fault injection and resilience validation in Kubernetes-native environments.", href: "https://chaos-mesh.org/docs/" },
      { title: "LitmusChaos", body: "Reference for Kubernetes-focused chaos experimentation and controlled resilience testing.", href: "https://litmuschaos.io/" },
    ],
  },
  {
    title: "Autonomic and intelligent operations foundations",
    items: [
      { title: "MAPE-K and autonomic computing", body: "Foundational autonomic computing concepts that shape the monitor-analyze-plan-execute knowledge loop behind SmartOps.", href: "https://research.ibm.com/autonomic/" },
      { title: "Root cause analysis in distributed systems", body: "Representative body of work on correlating telemetry, events, and topology to infer operational failure causes in complex systems.", href: "https://dl.acm.org/" },
      { title: "Agentic orchestration and AIOps literature", body: "Research direction connecting intelligent agents, adaptive decision systems, and cloud operations automation.", href: "https://scholar.google.com/" },
    ],
  },
];
