// status: published | presented | review | preprint | ongoing | report
export const research = [
  {
    title: "Why Specification-Compliant MCP–A2A Deployments Remain Vulnerable, and a Cross-Protocol Trust Propagation Model",
    year: 2026,
    status: "presented",
    venue: "Presented at ИБСТП 2026 (SibADI) · Dec 2026",
    area: "AI security",
    abstract:
      "Agent stacks join MCP (tool access) and A2A (delegation), but the two protocols share a data plane and no control plane, so identity, token scope and revocation never cross the seam between them. On a reproducible testbed with two MCP servers and three A2A agents, four STRIDE-mapped attack chains were run 30 times each under six defence configurations. The contribution is the Cross-Protocol Trust Propagation (CPTP) model: three backward-compatible extensions that add the missing control plane.",
    findings: [
      "A strictly specification-compliant deployment (audience-bound MCP OAuth, A2A v1.0 signed cards) stops only token-scope bleed; agent spoofing, cross-protocol injection and post-revocation access stay open.",
      "CPTP (token–server binding with cross-layer revocation, mandatory card attestation, a semantic firewall) closes all four, with no measurable latency cost.",
      "With six production LLMs as orchestrator, injection success ranged from 0% for four models to 60% for GPT-4o-mini and 100% for Llama-4 Scout: alignment is not a defence.",
      "A rule-based firewall was evaded by 15 of 24 adversarial payloads; an LLM-classifier gate caught all 24 with no false positives on benign outputs.",
    ],
    links: [
      { label: "Testbed", url: "https://github.com/IamdLite/Seam-Exploitation-in-Agentic-AI-Stacks", icon: "simple-icons:github" },
      { label: "Slides", url: "https://docs.google.com/presentation/d/1s4wBXimIidPGXvcnFrdTu5v10fKAZEgoEslFY0omlQ4/edit?usp=sharing", icon: "ph:presentation-chart-bold" },
    ],
    project: "/projects/seam-exploitation",
  },
  {
    title: "Understanding Employee Vulnerability to Social Engineering: A Systematic Literature Review",
    year: 2026,
    status: "published",
    venue: "AAIRJ · Feb 2026",
    area: "Human factors",
    abstract:
      "A systematic literature review of what makes some employees more susceptible to social engineering than others, covering personality traits, workload, training and organisational culture.",
    findings: [],
    links: [{ label: "ORCID", url: "https://orcid.org/0009-0003-6958-9159/", icon: "simple-icons:orcid" }],
  },
  {
    title: "A Profiling Framework for Identifying Employees at High Risk of Social Engineering",
    year: 2026,
    status: "published",
    venue: "Presented at ICICPE · Jan 2026",
    area: "Human factors",
    abstract:
      "Builds on the literature review: a framework that profiles which employees are most likely to fall for social-engineering threats, so awareness training can be targeted where it matters.",
    findings: [],
    links: [{ label: "ORCID", url: "https://orcid.org/0009-0003-6958-9159/", icon: "simple-icons:orcid" }],
  },
  {
    title: "AI-Generated vs Human-Written Code: OWASP Top 10 Vulnerability Exposure",
    year: 2025,
    status: "ongoing",
    venue: "Group research proposal",
    area: "Secure software",
    abstract:
      "How do AI-generated and human-written code compare in exposure to OWASP Top 10 vulnerabilities? A comparative study design using static analysis and manual review.",
    findings: [],
    links: [],
  },
  {
    title: "GEAhancer: Evolutionary Generation of Creative Images Using a Polygon-Based Genetic Algorithm",
    year: 2025,
    status: "preprint",
    venue: "Open-source study",
    area: "Evolutionary computing",
    abstract:
      "Extends MedGA's medically validated evolutionary framework from pixel-level optimisation to populations of semi-transparent polygons, producing 512×512 artistic enhancements while keeping bimodal medical-image support.",
    findings: [],
    links: [{ label: "Code", url: "https://github.com/IamdLite/Genetic-Algorithm-Multimodal-Image-Enhancer", icon: "simple-icons:github" }],
    project: "/projects/geahancer",
  },
  {
    title: "Demystifying LockBit's Message to the FBI",
    year: 2024,
    status: "report",
    venue: "Threat-intelligence write-up",
    area: "Threat intel",
    abstract:
      "Breaks down LockBit's statement after Operation Cronos, the likely PHP CVE entry vector, and what security stakeholders should take from it.",
    findings: [],
    links: [{ label: "Report", url: "https://github.com/IamdLite/lockbit-message-fbi", icon: "simple-icons:github" }],
    project: "/projects/lockbit-analysis",
  },
  {
    title: "Developing a Nanosatellite in 6 Steps: GazpromNeftSat1",
    year: 2024,
    status: "published",
    venue: "Medium",
    area: "Space systems",
    abstract:
      "How I used the IDM suite (CIC, simu_CIC, VTS Timeloop) to design a CubeSat mission during the Gazprom Neft championship.",
    findings: [],
    links: [{ label: "Article", url: "https://iamdlite.medium.com/", icon: "simple-icons:medium" }],
  },
  {
    title: "MyHome Africa: Open Data on African Brain Drain",
    year: 2024,
    status: "report",
    venue: "NASA OLS Nebula pilot cohort",
    area: "Open science",
    abstract:
      "An open-science data collection platform that maps the African diaspora, helping aspiring emigrants find their communities and governments retain talent.",
    findings: [],
    links: [{ label: "Code", url: "https://github.com/IamdLite/myhome_africa", icon: "simple-icons:github" }],
  },
];

export const researchStatus = {
  published: { label: "Published", tone: "neon" },
  presented: { label: "Presented", tone: "neon" },
  review: { label: "Under review", tone: "warn" },
  preprint: { label: "Preprint", tone: "ice" },
  ongoing: { label: "In progress", tone: "hot" },
  report: { label: "Report", tone: "dim" },
};
