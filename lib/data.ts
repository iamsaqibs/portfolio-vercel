export type PipelineStatus = "live" | "shipped";

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  status: PipelineStatus;
  impact: string;
  highlights: string[];
  stack: string[];
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  outcomes: string[];
  stack: string[];
  period?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const navLinks = [
  { id: "pipeline", label: "Pipeline" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const experience: Experience[] = [
  {
    id: "focus",
    company: "FOCUS",
    role: "Senior Software Engineer",
    location: "Islamabad · Remote",
    start: "Apr 2024",
    end: "Present",
    status: "live",
    impact: "Shipping production systems and mentoring across the engineering org.",
    highlights: [
      "Leading full-stack delivery for product and platform initiatives.",
      "Partnering with cross-functional teams on requirements, quality, and release readiness.",
    ],
    stack: ["Laravel", "React", "TypeScript", "GCP"],
  },
  {
    id: "victoria-plum",
    company: "Victoria Plum",
    role: "Senior Software Engineer",
    location: "Remote",
    start: "Apr 2024",
    end: "Oct 2024",
    status: "shipped",
    impact: "Built Go tooling that reshaped local development and kept Laravel/Vue commerce reliable on GCP.",
    highlights: [
      "Revamped the development workflow with an internal Go tool for managing local environments.",
      "Integrated Ometria for data-driven marketing and conversion-focused campaigns.",
      "Maintained high-performance Laravel and Vue.js applications across platforms.",
      "Deployed and managed cloud infrastructure on Google Cloud Platform.",
    ],
    stack: ["Go", "Laravel", "Vue.js", "GCP", "Ometria"],
  },
  {
    id: "ssi",
    company: "Strategic Systems International",
    role: "Senior Software Engineer",
    location: "Lahore, Pakistan",
    start: "Mar 2021",
    end: "Mar 2024",
    status: "shipped",
    impact: "Modernized legacy frontends, shipped Stripe checkout, and cut GCP spend while hardening CI/CD.",
    highlights: [
      "Stabilized Laradock builds and migrated a legacy product frontend to React.",
      "Redeveloped frontends with React, Redux, and Tailwind backed by Node/Express headless APIs.",
      "Designed a comprehensive checkout flow with Laravel, React, and Stripe.",
      "Integrated Avantlink and Impact Radius affiliate networks with Elasticsearch for BOPIS handoff.",
      "Drove GCP and BigQuery cost-control strategies with measurable savings.",
      "Owned CI/CD with GitHub Actions, PHPUnit, Cypress, and load/stress testing.",
    ],
    stack: ["Laravel", "React", "Redux", "Node.js", "Stripe", "GCP", "Cypress"],
  },
  {
    id: "codesorbit",
    company: "CodesOrbit",
    role: "Full Stack Developer",
    location: "Islamabad, Pakistan",
    start: "Sep 2020",
    end: "Mar 2021",
    status: "shipped",
    impact: "Built backend infrastructure for site-less clinical studies and led an internal localization SDK.",
    highlights: [
      "Orchestrated backend infrastructure for a proprietary mobile app for site-less clinical studies.",
      "Led a three-developer team building ALSDK, an internal localization development kit.",
      "Coordinated end-to-end delivery: requirements, partners, testing, and monitoring.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "APIs"],
  },
  {
    id: "redcubez",
    company: "Red Cubez Inc",
    role: "Software Engineer",
    location: "Islamabad, Pakistan",
    start: "Apr 2020",
    end: "Sep 2020",
    status: "shipped",
    impact: "Delivered health-critical applications with automated UX testing and strict data handling.",
    highlights: [
      "Built and delivered multiple health-critical applications with Laravel, Vue, and JavaScript.",
      "Automated UX testing for healthcare apps with GitHub Actions and Cypress.",
      "Upheld secure handling of sensitive health data to industry standards.",
    ],
    stack: ["Laravel", "Vue.js", "JavaScript", "Cypress"],
  },
  {
    id: "isaacs-code",
    company: "Isaac's Code",
    role: "Web Developer",
    location: "Islamabad, Pakistan",
    start: "Jun 2019",
    end: "Feb 2020",
    status: "shipped",
    impact: "Shipped a gamified telecom training product with leveling, currency, and in-app rewards.",
    highlights: [
      "Built a mobile and web app promoting PTCL core values in a gamified format.",
      "Collaborated with UI to craft interactive gameplay mechanics.",
      "Designed a 10-level progression system with virtual currency and unlockable rewards.",
    ],
    stack: ["Laravel", "React", "Redux", "Node.js", "MySQL"],
  },
];

export const projects: Project[] = [
  {
    id: "claimit",
    title: "ClaimIt",
    subtitle: "Site-less clinical trials",
    summary:
      "Backend and platform work for a proprietary mobile interface that runs clinical trials without physical site visits—bringing the study to each subject's device.",
    outcomes: [
      "Supported robust remote data collection and higher compliance.",
      "Helped reduce trial overhead versus traditional on-site models.",
      "Integrated backend services tightly with the mobile experience.",
    ],
    stack: ["Laravel", "APIs", "Mobile backend"],
    period: "2020–2021",
  },
  {
    id: "ptcl-vapp",
    title: "PTCL VApp",
    subtitle: "Gamified core-values training",
    summary:
      "Mobile and web application that teaches Pakistan's largest telecom provider's core values through MCQs, interactive games, leaderboards, and coin rewards across 10 levels.",
    outcomes: [
      "Shipped a full leveling system with virtual currency and in-app purchases.",
      "Kept engagement high through gameplay loops and digital certification.",
      "Reported directly to the CTO on progression and reward design.",
    ],
    stack: ["Laravel", "React", "Redux", "Node.js", "MySQL"],
    period: "2019–2020",
  },
  {
    id: "dentinect",
    title: "Dentinect",
    subtitle: "Smart oral healthcare platform",
    summary:
      "Digitally integrated oral healthcare solution connecting dentists, practices, patients, students, and researchers—with a focus on orthodontics workflows.",
    outcomes: [
      "Delivered health-critical features with Laravel and Vue.",
      "Maintained compliance-minded handling of sensitive health data.",
      "Automated UX testing with GitHub Actions and Cypress.",
    ],
    stack: ["Laravel", "Vue.js", "JavaScript", "Cypress"],
    period: "2020",
  },
  {
    id: "rms",
    title: "Review Management System",
    subtitle: "Academic evaluation automation",
    summary:
      "Complete automation of Final Year Project and MS/PhD thesis evaluation at COMSATS University Islamabad, Wah Campus—a transparent portal for students and supervisors.",
    outcomes: [
      "Led backend development for a production campus deployment.",
      "Digitized evaluation workflows end to end.",
      "Improved transparency for students and supervisors.",
    ],
    stack: ["Laravel", "PHP", "MySQL"],
    period: "2019–2020",
  },
  {
    id: "commerce-systems",
    title: "Commerce Systems",
    subtitle: "Checkout, payments & affiliate BOPIS",
    summary:
      "Enterprise commerce work spanning Stripe checkout, React storefronts, and affiliate network integrations that hand shoppers from client BOPIS to retailer checkout.",
    outcomes: [
      "Shipped a full checkout flow with Laravel, React, and Stripe.",
      "Integrated Avantlink and Impact Radius with Elasticsearch.",
      "Modernized legacy frontends to React, Redux, and Tailwind.",
    ],
    stack: ["Laravel", "React", "Stripe", "Elasticsearch", "Node.js"],
    period: "2021–2024",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["PHP", "JavaScript", "TypeScript", "Go", "C++", "C", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Redux", "Vue.js", "Tailwind CSS", "jQuery"],
  },
  {
    label: "Backend",
    items: ["Laravel", "Node.js", "Express", "REST APIs", "Microservices"],
  },
  {
    label: "Cloud & Ops",
    items: ["GCP", "Docker", "CI/CD", "GitHub Actions", "BigQuery"],
  },
  {
    label: "Quality",
    items: ["Cypress", "PHPUnit", "Unit testing", "TDD", "Load testing"],
  },
  {
    label: "Practices",
    items: ["OOP", "Distributed systems", "Mentorship", "Code review"],
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "COMSATS University",
  location: "Wah, Pakistan",
  period: "Feb 2016 – Jan 2020",
};

export const certifications = [
  "ISO 27001 Foundation — Information Security",
  "ISMS — Cyber Security",
  "AWS Strategic Enablement — Containers",
  "Business Communication (SSI)",
];

export const aboutParagraphs = [
  "I build things that stay up. Over six years I've moved from Laravel backends and gamified products to senior roles shipping commerce, healthcare, and cloud infrastructure—always with an eye on latency, availability, and the people who maintain the system next.",
  "Software engineering, to me, is an unending puzzle: creativity, organization, and sequential problem-solving in equal measure. I advocate for tests, clear pipelines, and mentoring that compounds team velocity.",
  "When I'm not in a pull request, I'm usually gaming—strategy titles that scratch the same itch as designing a good deploy path.",
];
