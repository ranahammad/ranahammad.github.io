/**
 * Site-wide identity, contact details and SEO settings.
 * Everything here is public: do not add private information.
 */

export const site = {
  url: "https://ranahammad.me",
  name: "Rana Hammad Hussain",
  shortName: "Rana Hammad",
  initials: "RH",
  role: "Engineering Leader",
  /** Positioning line shown above the name and in structured data. */
  positioning: ["Engineering Leader", "AI & Agentic Engineering", "Product Delivery"],
  headline: "Engineering leader building AI-powered products and AI-native teams.",
  location: "Remote · open to relocation",
  /** Main portrait, used for structured data and link previews. */
  photo: "/images/portraits/rana-hammad-hussain-1.jpg",
  /** Home-page portraits: one is picked per browser session (see components/portrait.tsx). Add more here. */
  portraits: [
    "/images/portraits/rana-hammad-hussain-1.jpg",
    "/images/portraits/rana-hammad-hussain-2.jpg",
    "/images/portraits/rana-hammad-hussain-3.jpg",
    "/images/portraits/rana-hammad-hussain-4.jpg",
  ],
  description:
    "Engineering leader with 20+ years in software, building AI-powered products, AI-native teams and agentic workflows, and delivering at scale.",
  intro: [
    "I've spent two decades building software, leading engineering teams and delivering products: from Nordic pension and insurance platforms and cross-platform apps to AI products used by more than 100,000 people.",
    "My focus now is helping engineering organisations become AI-native, through agentic workflows, intelligent automation, better engineering practices and reliable AI-powered products. I lead teams and set direction, and I still design systems, review code and ship pull requests myself.",
  ],
  /** Shown as the availability indicator and in the contact section. */
  availability: {
    label: "Open to remote opportunities",
    detail:
      "I'm exploring Engineering Manager, Head of Engineering and AI engineering leadership roles, including hands-on technical leadership. Remote, or with relocation.",
  },
  /** Topics for the Person structured data. */
  knowsAbout: [
    "Engineering leadership",
    "AI-powered product development",
    "AI-native engineering",
    "Agentic workflows",
    "Backend architecture",
    "Distributed systems",
    "Cross-platform product delivery",
    "Agile delivery",
  ],
  /**
   * Search engines are kept away until the portfolio is approved for launch.
   * Flip to `true` to allow indexing (updates robots meta tags and robots.txt).
   */
  indexable: true,
} as const;

/** Headline numbers for the home page. Each one is sourced from data/experience.ts. */
export const keyMetrics = [
  { value: "20+", label: "years building software" },
  { value: "100K+", label: "users on EVE, the AI guide my team scaled" },
  { value: "12+", label: "product launches in 28 months at Mindvalley" },
  { value: "~10", label: "engineers led at Danica Pension" },
] as const;

export const contact = {
  email: "rana.hammad@live.com",
  linkedin: "https://www.linkedin.com/in/ranahammad",
  linkedinRecommendations: "https://www.linkedin.com/in/ranahammad/details/recommendations/",
  github: "https://github.com/ranahammad",
  /** Path to a public CV in /public, or null until one is approved. */
  cv: "/rana-hammad-hussain-cv.pdf" as string | null,
} as const;

/**
 * Files offered by the Download menus. The CV Markdown is converted from cv/cv.html
 * (scripts/cv-to-markdown.py); the profile is generated from data/ on every build
 * (scripts/generate-profile.mjs).
 */
export const downloads = [
  ...(contact.cv ? [{ label: "CV", format: "PDF", href: contact.cv }] : []),
  { label: "CV", format: "Markdown", href: "/rana-hammad-hussain-cv.md" },
  { label: "Profile", format: "Markdown", href: "/rana-hammad-hussain-profile.md" },
];

export type Download = (typeof downloads)[number];

export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "Lead from the code",
    body: "I manage teams and still ship. Writing and reviewing code keeps my decisions grounded in how the system really behaves.",
  },
  {
    title: "Evidence over opinion",
    body: "I run it end to end in production, read the error logs and compare changes line by line before calling something done.",
  },
  {
    title: "Incidents are lessons",
    body: "Every serious incident ends with a postmortem and a lasting change: architecture, a checklist or an automated test.",
  },
  {
    title: "AI-native by default",
    body: "Agents, automated reviews and triage routines take the repetitive work, so engineers spend their time on judgement and design.",
  },
  {
    title: "Credit the team",
    body: "I give ownership away, celebrate people publicly, and measure myself by how much the engineers around me grow.",
  },
  {
    title: "Write plainly",
    body: "Clear specs, PR titles that describe user outcomes, and documentation that a new joiner can follow on day one.",
  },
];
