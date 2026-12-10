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
  tagline: "Engineering leader for AI-native products and teams.",
  location: "Kuala Lumpur, Malaysia",
  description:
    "Personal professional portfolio of Rana Hammad Hussain, covering engineering leadership, software architecture, AI engineering and product development.",
  intro: [
    "I've spent two decades building software: from computer vision and mobile games in Lahore, to pension platforms for Nordic financial services, to AI products at Mindvalley in Kuala Lumpur.",
    "Today I lead engineering teams that build AI-powered products, and I help them work AI-native: agents, automated quality gates and Claude Code in everyday delivery. I still design systems, review code and ship pull requests myself.",
  ],
  /**
   * Search engines are kept away until the portfolio is approved for launch.
   * Flip to `true` to allow indexing (updates robots meta tags and robots.txt).
   */
  indexable: false,
} as const;

export const contact = {
  email: "rana.hammad@live.com",
  linkedin: "https://www.linkedin.com/in/ranahammad",
  github: "https://github.com/ranahammad",
  /** Path to a public CV in /public, or null until one is approved. */
  cv: null as string | null,
} as const;

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "20+", label: "years building software" },
  { value: "100K+", label: "users on EVE, the AI guide my team scaled" },
  { value: "12+", label: "product launches in 28 months at Mindvalley" },
  { value: "430+", label: "pull requests authored as an engineering manager" },
];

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
