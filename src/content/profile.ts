/**
 * All site copy lives here. Components read from this file and never hard-code text.
 *
 * Convention: any string that starts with "TODO" is unconfirmed. In development
 * the UI outlines it (see <Copy />) so it is easy to spot.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** "YYYY-MM" */
export type YearMonth = `${number}-${number}`;

export type Link = {
  label: string;
  href: string;
  /** Opens in a new tab and gets the ↗ glyph. */
  external?: boolean;
};

export type ImageSlot = {
  /** Human-readable slot name shown on the placeholder. */
  slot: string;
  /** Path under /public, e.g. "/images/portrait.jpg". */
  src: string;
  /** CSS aspect ratio, e.g. "4 / 5". */
  ratio: string;
  alt: string;
};

export type Span = {
  /** DOM id of the section; also the URL hash. */
  id: string;
  /** "00" … "07" */
  index: string;
  /** Trace label, e.g. "run.start". */
  name: string;
};

export type SectionHeading = {
  title: string;
};

export type Role = {
  id: string;
  org: string;
  title: string;
  location?: string;
  start: YearMonth;
  /** null = ongoing (open span). */
  end: YearMonth | null;
  /** Shown as a tag, e.g. "Internship". */
  kind: string;
  /** One line about the organization, plus its public pages. */
  company?: { about: string; links: Link[] };
  /** Bullets may wrap key phrases in **double asterisks** to emphasise them. */
  bullets: string[];
  /** Skills used in the role. */
  tags: string[];
  /** Related pages (events, programs). */
  links?: Link[];
};

export type Project = {
  id: string;
  index: string;
  name: string;
  year: string;
  /** Short stack shown in the index row. */
  rowStack: string[];
  featured?: boolean;
  /** Amber badge, e.g. "Live on Google Play". */
  badge?: string;
  /** Neutral tag, e.g. "client work". */
  tag?: string;
  whatItIs: string;
  whatIBuilt: string[];
  stack: string[];
  links: Link[];
};

export type SkillGroup = {
  key: string;
  label: string;
  /** One line: what this group is for. */
  blurb: string;
  icon: "spark" | "server" | "layers" | "database" | "wrench" | "cloud" | "flow" | "globe";
  items: string[];
};

export type Credential = {
  name: string;
  issuer: string;
  href: string;
};

export type ReportLine = {
  text: string;
  /** 0–1, rendered in --signal. */
  confidence?: number;
  /** Rendered in --amber. */
  risk?: string;
};

// ---------------------------------------------------------------------------
// Identity
// ---------------------------------------------------------------------------

export const person = {
  name: "Samanvay Kumar",
  fullName: "Tadakamalla Samanvay Kumar",
  /** The hero shows the full name on one line; each word rises in turn. */
  nameLines: ["Tadakamalla", "Samanvay", "Kumar"],
  jobTitle: "Computer Science Student · Generative AI & Agentic Systems",
  city: "Hyderabad",
  country: "India",
  timezone: "IST",
  traceId: "sk-2026",
  status: "open to GenAI / AI engineering roles",
  email: "t.samanvaykumar@gmail.com",
  resume: "/resume",
  resumePdf: "/resume.pdf",
  social: {
    github: "https://github.com/samanvay-kumar",
    linkedin: "https://linkedin.com/in/samanvay-kumar-tadakamalla",
    pypi: "https://pypi.org/project/samanvay-sdk/",
    medium: "https://medium.com/@t.samanvaykumar",
    credly: "https://www.credly.com/badges/ee90730b-4fb0-458b-9f0c-37004cb35553",
  },
  alumniOf: ["Birla Institute of Technology and Science, Pilani", "NxtWave of Innovation in Advanced Technologies (NIAT)"],
} as const;

// ---------------------------------------------------------------------------
// Trace spans (home page sections, in order)
// ---------------------------------------------------------------------------

export const spans: Span[] = [
  { id: "top", index: "00", name: "intro" },
  { id: "about", index: "01", name: "about" },
  { id: "experience", index: "02", name: "experience" },
  { id: "skills", index: "03", name: "skills" },
  { id: "work", index: "04", name: "projects" },
  { id: "credentials", index: "05", name: "certifications" },
  { id: "community", index: "06", name: "community" },
  { id: "contact", index: "07", name: "contact" },
];

// ---------------------------------------------------------------------------
// Chrome (header, rail, skip link)
// ---------------------------------------------------------------------------

export const chrome = {
  skipLink: "Skip to content",
  brand: "samanvay.kumar",
  railLabel: "trace",
  railAriaLabel: "Sections",
  spanCount: (n: number, total: number) => `span ${n}/${total}`,
  headerResume: { label: "résumé", href: "/resume" } satisfies Link,
  paletteHint: "⌘K",
  navAriaLabel: "Main",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  /** Top navbar: section links (ids match `spans`). */
  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Projects" },
    { id: "credentials", label: "Certifications" },
    { id: "community", label: "Community" },
    { id: "contact", label: "Contact" },
  ],
  progressLabel: "read",
} as const;

// ---------------------------------------------------------------------------
// 00 · Hero
// ---------------------------------------------------------------------------

export const hero = {
  subtitle:
    "Third-year Computer Science undergrad and Claude Certified Developer. I love exploring Generative AI and AI applications, and turning them into something meaningful.",
  ctaWork: { label: "View project", href: "#work" } satisfies Link,
  ctaResume: { label: "Résumé", href: "/resume" } satisfies Link,
  /** Developer profiles shown under the hero CTAs. */
  social: [
    { label: "GitHub", href: "https://github.com/samanvay-kumar", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/samanvay-kumar-tadakamalla", icon: "linkedin" },
    { label: "Medium", href: "https://medium.com/@t.samanvaykumar", icon: "medium" },
  ] as const,
  /** Right-hand card: where things stand right now. */
  snapshotLabel: "Snapshot",
  snapshot: [
    { key: "Experience", value: "AI Intern, ShiftAI · Jun 2025 – Jun 2026" },
    { key: "Certified", value: "Claude Certified Developer – Foundations" },
  ],
};

// ---------------------------------------------------------------------------
// 01 · About
// ---------------------------------------------------------------------------

export const about = {
  heading: { title: "About Me" } satisfies SectionHeading,
  paragraph:
    "One year as an AI Intern at ShiftAI, working on an enterprise AI SDK, Context Engine and Knowledge Graph. Outside work I build agentic systems like StratFlow, automate workflows with n8n, and help run NIAT's Gen AI Club, from 900+ person hackathons to teaching AI in schools.",
  focusLabel: "What I focus on",
  focus: [
    {
      title: "LLM applications",
      text: "RAG, prompt engineering and chatbots, built with LangChain and FastAPI.",
    },
    {
      title: "Agentic systems",
      text: "Multi-agent workflows that turn real-time signals into reports and actions, like StratFlow.",
    },
    {
      title: "Context & knowledge",
      text: "Context management, knowledge graphs and SDKs for enterprise AI agents.",
    },
  ],
  factsLabel: "Quick facts",
  meta: [
    { key: "Role", value: ["Computer Science student"] },
    { key: "Focus", value: ["Generative AI", "Agentic systems"] },
    { key: "Experience", value: ["1 yr industry"] },
    { key: "Location", value: ["Hyderabad, India (IST)"] },
  ],
  educationLabel: "Education",
  education: [
    { degree: "B.Sc. Computer Science", school: "BITS Pilani (WILP)", years: "2024 – 2027" },
    {
      degree: "Advanced Course in CS, AI & ML Specialization",
      school: "NIAT, Hyderabad",
      years: "Aug 2024 – 2028",
    },
  ],
};

// ---------------------------------------------------------------------------
// 02 · Experience
// ---------------------------------------------------------------------------

export const experience = {
  heading: { title: "Work Experience" } satisfies SectionHeading,
  presentLabel: "Present",
  labels: { about: "About the company", did: "What I did", used: "Skills used", links: "Links" },
  roles: [
    {
      id: "shiftai",
      org: "ShiftAI",
      title: "AI Intern",
      location: "Bengaluru",
      start: "2025-06",
      end: "2026-06",
      kind: "Internship",
      company: {
        about:
          "Agentic AI consultancy in Bengaluru that designs, deploys and scales production AI agents, focused on operational intelligence for manufacturing.",
        links: [
          { label: "theshiftai.in", href: "https://theshiftai.in", external: true },
          { label: "LinkedIn", href: "https://www.linkedin.com/company/theshiftai-in/", external: true },
        ],
      },
      bullets: [
        "Contributed to an **agent-centric context management system** that dynamically retrieves and manages relevant enterprise information for AI agents.",
        "Worked on an **enterprise Knowledge Graph** structuring business entities and relationships, so agents can use connected enterprise knowledge.",
        "Developed an **SDK** that lets developers integrate context management into agentic applications.",
        "Authored and published the **official API documentation**, with method explanations and practical code examples.",
      ],
      tags: ["Python", "AI Agents", "Context Engineering", "Knowledge Graphs", "SDK Development", "API Docs"],
    },
    {
      id: "genai-ops",
      org: "NIAT Gen AI Club",
      title: "Operations Manager",
      location: "Hyderabad",
      start: "2024-12",
      end: null,
      kind: "Volunteering",
      bullets: [
        "**Teach AI for Impact:** AI awareness and hands-on sessions for Class 11–12 students.",
        "Co-organized **Pixel to Product**, a GenAI hackathon with **900+ participants**: planning, execution, evaluation and winner selection.",
        "Organized AI and prompt engineering workshops, plus industry speaker and podcast sessions.",
      ],
      tags: ["Event Operations", "Teaching", "Community Building"],
      links: [
        { label: "Teach AI for Impact", href: "TODO-teach-ai-url", external: true },
        { label: "Pixel to Product", href: "TODO-pixel-to-product-url", external: true },
      ],
    },
  ] satisfies Role[],
};

// ---------------------------------------------------------------------------
// 03 · Projects
// ---------------------------------------------------------------------------

export const projectsSection = {
  heading: { title: "Projects" } satisfies SectionHeading,
  labels: {
    whatItIs: "What it is",
    whatIBuilt: "What I built",
    stack: "Stack",
    links: "Links",
    delivery: "Delivery",
  },
};

export const stratflowDelivery = {
  channel: "#strategy",
  bot: "StratFlow",
  botTag: "APP",
  time: "9:00 AM",
  title: "Strategic Intelligence Report",
  // TODO: illustrative sample values; replace with an approved real report excerpt.
  lines: [
    { text: "Market signal: competitor launch in adjacent category", confidence: 0.86 },
    { text: "Demand trend: rising search interest, 3 sources agree", confidence: 0.74 },
    { text: "Supply risk flagged for key component", risk: "risk: medium" },
    { text: "Recommended action: re-prioritise roadmap item #2" },
  ] satisfies ReportLine[],
  actions: ["Approve", "Reject"],
  attachment: "strategic-report.pdf",
  mockNote: "Illustrative mock. Not a real workspace.",
  srSummary:
    "Mock chat message from StratFlow in a #strategy channel, delivering a Strategic Intelligence Report with confidence scores, a risk flag, a recommended action, approve and reject buttons, and a PDF attachment.",
  confidenceLabel: "confidence",
};

export const projects: Project[] = [
  {
    id: "stratflow",
    index: "01",
    name: "StratFlow Ops Agent",
    year: "2026",
    rowStack: ["Python", "FastAPI", "LangChain"],
    featured: true,
    whatItIs:
      "A multi-agent strategic intelligence system for R&D teams. It takes research requests in Slack, pulls real-time signals from multiple public sources, and produces a Strategic Intelligence Report with confidence scores, risk analysis and recommended actions.",
    whatIBuilt: [
      "Reports are delivered as formatted Slack messages and downloadable PDFs, with one-click approve/reject that triggers downstream execution.",
      "The architecture supports Teams as another channel.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "Supabase", "Slack API"],
    links: [
      { label: "GitHub", href: "https://github.com/samanvay-kumar/StratFlow-Ops-Agent", external: true },
    ],
  },
];

// ---------------------------------------------------------------------------
// 04 · Community & impact
// ---------------------------------------------------------------------------

export const community = {
  heading: { title: "Community & Leadership" } satisfies SectionHeading,
  labels: {
    club: "NIAT Gen AI Club",
    teach: "Teach AI for Impact",
    awards: "Awards",
  },
  club: { roleId: "genai-ops" },
  hackathon: {
    name: "Pixel to Product",
    value: 900,
    suffix: "+",
    label: "participants — co-organized",
    // TODO: paste the hackathon page or LinkedIn post URL.
    link: { label: "View the hackathon", href: "TODO-pixel-to-product-url", external: true } satisfies Link,
    photos: [1, 2, 3].map((n) => ({
      slot: `Hackathon photo ${n}`,
      src: `/images/community/hackathon-${n}.jpg`,
      ratio: "3 / 2",
      alt: `Pixel to Product hackathon, photo ${n}`,
    })) satisfies ImageSlot[],
  },
  teachAi: {
    name: "Teach AI for Impact",
    description: "AI awareness and hands-on sessions for Class 11–12 students.",
    // TODO: paste the program page or LinkedIn post URL.
    link: { label: "View the program", href: "TODO-teach-ai-url", external: true } satisfies Link,
    photos: [1, 2, 3, 4].map((n) => ({
      slot: `Teach AI photo ${n}`,
      src: `/images/community/teach-ai-${n}.jpg`,
      ratio: "4 / 3",
      alt: `Teach AI for Impact session, photo ${n}`,
    })) satisfies ImageSlot[],
  },
  awards: [{ name: "Event Organizer Award", detail: "Starlit'24, NIAT" }],
};

// ---------------------------------------------------------------------------
// 05 · Skills
// ---------------------------------------------------------------------------

export const skills = {
  heading: { title: "Skills" } satisfies SectionHeading,
  /** The first `featuredCount` groups form the "Core expertise" panel. */
  featuredLabel: "Core expertise",
  featuredCount: 2,
  groups: [
    {
      key: "generative_ai",
      label: "Generative AI & LLMs",
      blurb: "Designing and shipping LLM apps and agents.",
      icon: "spark",
      items: [
        "LLM Application Development",
        "Prompt Engineering",
        "RAG",
        "AI Agents & Multi-Agent Systems",
        "Chatbot Development",
        "Knowledge Graphs",
        "Vector Databases",
      ],
    },
    {
      key: "frameworks",
      label: "AI Frameworks",
      blurb: "Orchestration, tools and local models.",
      icon: "layers",
      items: ["LangChain", "LangGraph", "Model Context Protocol (MCP)", "Ollama"],
    },
    {
      key: "backend",
      label: "Backend",
      blurb: "APIs and SDKs that agents run on.",
      icon: "server",
      items: ["Python", "C++", "FastAPI", "REST APIs", "SDK Development", "Pydantic", "NumPy", "Pandas"],
    },
    {
      key: "databases",
      label: "Databases",
      blurb: "Relational, document and graph stores.",
      icon: "database",
      items: ["PostgreSQL", "MySQL", "Supabase", "Neo4j", "MongoDB"],
    },
    {
      key: "cloud",
      label: "Cloud",
      blurb: "Deploying and running services.",
      icon: "cloud",
      items: ["Microsoft Azure (VMs)", "Docker"],
    },
    {
      key: "automation",
      label: "Automation",
      blurb: "Event-driven workflows.",
      icon: "flow",
      items: ["n8n"],
    },
    {
      key: "dev_tools",
      label: "Developer Tools",
      blurb: "Day-to-day tooling.",
      icon: "wrench",
      items: ["Git", "GitHub", "GitLab", "Postman", "Cursor"],
    },
    {
      key: "languages",
      label: "Languages",
      blurb: "Spoken.",
      icon: "globe",
      items: ["English", "Telugu", "Hindi"],
    },
  ] satisfies SkillGroup[],
};

// ---------------------------------------------------------------------------
// 06 · Credentials
// ---------------------------------------------------------------------------

export const credentials = {
  heading: { title: "Certifications" } satisfies SectionHeading,
  verifyLabel: "Verify",
  featured: {
    name: "Claude Certified Developer – Foundations",
    code: "CCDV-F",
    issuer: "Anthropic",
    href: "https://www.credly.com/badges/ee90730b-4fb0-458b-9f0c-37004cb35553",
    verifyLabel: "Verify on Credly",
    badge: {
      slot: "Claude cert badge",
      src: "/images/cert-claude.png",
      ratio: "1 / 1",
      alt: "Claude Certified Developer – Foundations badge",
    } satisfies ImageSlot,
  },
  list: [
    {
      name: "Introduction to Model Context Protocol",
      issuer: "Anthropic",
      href: "https://verify.skilljar.com/c/kwqexyrnaa7n",
    },
    {
      name: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      href: "https://verify.skilljar.com/c/vyhn4k8u4hgz",
    },
    {
      name: "AI Capabilities and Limitations",
      issuer: "Anthropic",
      href: "https://verify.skilljar.com/c/86m9tmwkkrsj",
    },
    {
      name: "LangChain for LLM Application Development",
      issuer: "DeepLearning.AI",
      href: "https://www.deeplearning.ai/accomplishments/d56d2d6d-2c50-43ee-bfa6-b66ee602d811",
    },
    {
      name: "Functions, Tools and Agents with LangChain",
      issuer: "DeepLearning.AI",
      href: "https://www.deeplearning.ai/accomplishments/485e0d9d-e680-4cee-a2bd-83a761af3a99",
    },
    {
      name: "Building Applications with Vector Databases",
      issuer: "DeepLearning.AI",
      href: "https://www.deeplearning.ai/accomplishments/6882139b-3fae-423d-99c6-6fac89bcbe1e",
    },
    {
      name: "Safe and Reliable AI via Guardrails",
      issuer: "DeepLearning.AI",
      href: "https://www.deeplearning.ai/accomplishments/18a08fc0-6627-4095-b11e-29d564759df9",
    },
  ] satisfies Credential[],
};

// ---------------------------------------------------------------------------
// 07 · Contact
// ---------------------------------------------------------------------------

export const contact = {
  statusLine: "Open to GenAI and AI engineering roles.",
  headline: { title: "Get in Touch" } satisfies SectionHeading,
  copiedToast: "copied ✓",
  copyHint: "click to copy",
  mailFallback: { label: "or open mail app", href: "mailto:t.samanvaykumar@gmail.com" } satisfies Link,
  links: [
    { label: "GitHub", href: person.social.github, external: true },
    { label: "LinkedIn", href: person.social.linkedin, external: true },
    { label: "PyPI", href: person.social.pypi, external: true },
    { label: "Credly", href: person.social.credly, external: true },
    { label: "Résumé", href: person.resume },
  ] satisfies Link[],
  motto: "Learn continuously, build meaningful software, create impact through technology.",
  copyright: "© 2026",
  colophon: "built with Next.js · deployed on Vercel",
};

// ---------------------------------------------------------------------------
// Résumé page: text copied from the Google Doc résumé, without the phone number.
// ---------------------------------------------------------------------------

export const resume = {
  meta: {
    title: "Résumé — Tadakamalla Samanvay Kumar",
    description: "Résumé of Tadakamalla Samanvay Kumar, Computer Science student.",
  },
  ui: {
    back: "← back",
    download: "Download PDF",
    label: "résumé",
  },
  name: "Tadakamalla Samanvay Kumar",
  contacts: [
    { label: "t.samanvaykumar@gmail.com", href: "mailto:t.samanvaykumar@gmail.com" },
    { label: "linkedin.com/in/samanvay-kumar-tadakamalla", href: "https://linkedin.com/in/samanvay-kumar-tadakamalla" },
    { label: "github.com/samanvay-kumar", href: "https://github.com/samanvay-kumar" },
    { label: "Hyderabad, India" },
  ],
  sections: {
    summary: "Summary",
    experience: "Experience",
    projects: "Projects",
    certifications: "Certifications",
    education: "Education",
    skills: "Skills",
  },
  summary:
    "Third-year Computer Science undergraduate and Claude Certified Developer - Foundations, with one year of experience as an AI Intern at ShiftAI, contributing to the development of an enterprise AI SDK, Context Engine, and Knowledge Graph. Hands-on experience building LLM applications and chatbots, including StratFlow, a multi-agent system using Python, FastAPI and LangChain. Seeking Generative AI Engineer and AI Engineering opportunities.",
  experience: [
    {
      title: "AI Intern",
      org: "ShiftAI, Bengaluru",
      dates: "Jun 2025 – Jun 2026",
      bullets: [
        "Contributed to the development of an agent-centric context management system that dynamically retrieves and manages relevant enterprise information for AI agents.",
        "Worked on building an enterprise Knowledge Graph to structure business entities and relationships, enabling agents to leverage connected enterprise knowledge.",
        "Developed an SDK enabling developers to integrate context management capabilities into agentic applications.",
        "Authored and published official API documentation with method explanations and practical code examples to help developers integrate and use the services.",
      ],
    },
    {
      title: "Operations Manager",
      org: "NIAT Gen AI Club",
      dates: "Dec 2024 – Present",
      bullets: [
        "Teach AI for Impact: Conducted AI awareness and practical learning sessions for Class 11 and 12 students, introducing them to AI concepts and real-world applications.",
        "Co-organized Pixel to Product, a Generative AI hackathon attracting 900+ participants, coordinating event planning, execution, project evaluation and winner selection.",
        "Helped organize AI and Prompt Engineering workshops, coordinated industry speaker and podcast sessions, and supported club growth through student engagement and outreach.",
      ],
    },
  ],
  projects: [
    {
      name: "StratFlow Ops Agent",
      stack: "Python, FastAPI, LangChain, Supabase, Slack API",
      link: { label: "GitHub", href: "https://github.com/samanvay-kumar/StratFlow-Ops-Agent" },
      bullets: [
        "Multi-agent strategic intelligence system that takes research requests in Slack, fetches real-time signals from multiple public data sources and uses LLMs to produce a Strategic Intelligence Report with confidence scores, risk analysis and recommended actions.",
        "Delivers reports as formatted Slack messages and downloadable PDFs, with a one-click approval/rejection workflow that triggers downstream execution.",
      ],
    },
    {
      name: "n8n Automation Workflows Portfolio",
      stack: "n8n, REST APIs, Event-driven Automation",
      link: { label: "GitHub", href: "https://github.com/samanvay-kumar/Samanvay_N8n_Workflows_Portfolio" },
      bullets: [
        "Growing portfolio of automation workflows, including a Social Media Post Generator (LinkedIn and X) and an AI News Summariser.",
        "Each workflow is documented, screenshot-annotated and exported as importable JSON with safe credential handling.",
      ],
    },
  ],
  certifications: [
    {
      label: "Claude Certified Developer - Foundations CCDV-F (Anthropic)",
      href: "https://www.credly.com/badges/ee90730b-4fb0-458b-9f0c-37004cb35553",
    },
    { label: "Introduction to Model Context Protocol (Anthropic)", href: "https://verify.skilljar.com/c/kwqexyrnaa7n" },
    { label: "AI Fluency: Framework & Foundations (Anthropic)", href: "https://verify.skilljar.com/c/vyhn4k8u4hgz" },
    { label: "AI Capabilities and Limitations (Anthropic)", href: "https://verify.skilljar.com/c/86m9tmwkkrsj" },
    {
      label: "LangChain for LLM Application Development",
      href: "https://www.deeplearning.ai/accomplishments/d56d2d6d-2c50-43ee-bfa6-b66ee602d811",
    },
    {
      label: "Functions, Tools and Agents with LangChain",
      href: "https://www.deeplearning.ai/accomplishments/485e0d9d-e680-4cee-a2bd-83a761af3a99",
    },
    {
      label: "Building Applications with Vector Databases",
      href: "https://www.deeplearning.ai/accomplishments/6882139b-3fae-423d-99c6-6fac89bcbe1e",
    },
    {
      label: "Safe and reliable AI via guardrails",
      href: "https://www.deeplearning.ai/accomplishments/18a08fc0-6627-4095-b11e-29d564759df9",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science",
      school: "Birla Institute of Technology and Science (BITS), Pilani · WILP",
      dates: "2024 – 2027",
    },
    {
      degree: "Advanced Course in CS — AI & ML Specialization",
      school: "NxtWave of Innovation in Advanced Technologies (NIAT), Hyderabad",
      dates: "Aug 2024 – 2028",
    },
  ],
  skills: [
    {
      label: "Generative AI & LLMs",
      value:
        "LLM Application Development, Prompt Engineering, Retrieval-Augmented Generation (RAG), AI Agents & Multi-Agent Systems, Chatbot Development, Knowledge Graphs, Vector Databases",
    },
    { label: "AI Frameworks & Tools", value: "LangChain, LangGraph, Model Context Protocol (MCP), Ollama" },
    { label: "Backend", value: "Python, C++, FastAPI, REST APIs, SDK Development, Pydantic, NumPy, Pandas" },
    { label: "Databases", value: "PostgreSQL, MySQL, Supabase, Neo4j, MongoDB" },
    { label: "Workflow Automation", value: "n8n" },
    { label: "Developer Tools", value: "Git, GitHub, GitLab, Postman, Cursor, Replit, Lovable, Bolt" },
    { label: "Cloud", value: "Microsoft Azure (Virtual Machines), Docker" },
    { label: "Spoken Languages", value: "English, Telugu, Hindi" },
  ],
};

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const site = {
  title: "Samanvay Kumar",
  description:
    "Tadakamalla Samanvay Kumar is a Computer Science student exploring Generative AI and building LLM applications and multi-agent systems. Claude Certified Developer, former AI Intern at ShiftAI, creator of StratFlow.",
  // TODO: set to the production domain once deployed.
  url: "https://TODO-domain.vercel.app",
};

export const isTodo = (value: string) => value.startsWith("TODO");
