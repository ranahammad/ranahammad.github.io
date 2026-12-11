/**
 * Case studies shown at /work/ and /work/<slug>/.
 * Sources: Rana's Mindvalley career retrospective (kept private, not in this repo),
 * his CV and LinkedIn profile, and facts he supplied for the Danica Pension study.
 * Colleague names, internal tool names and security specifics are left out on purpose.
 * Every case study follows the same nine-part structure (see `caseStudySections`).
 */

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  /** Employer of record, when the work was through a consultancy. */
  via?: string;
  period: string;
  role: string;
  /** Short team description for the "At a glance" panel. */
  team: string;
  summary: string;
  metrics: Metric[];
  stack: string[];
  // The nine parts, in reading order.
  context: string[];
  challenges: string[];
  ownership: string[];
  collaboration: string[];
  decisions: string[];
  execution: string[];
  outcomes: string[];
  lessons: string[];
};

/** Headings for the nine-part structure, in order. `stack` is rendered as tags. */
export const caseStudySections = [
  { key: "context", heading: "Business context" },
  { key: "challenges", heading: "Problem and challenges" },
  { key: "ownership", heading: "My role and ownership" },
  { key: "collaboration", heading: "Team and collaboration" },
  { key: "decisions", heading: "Technical decisions and architecture" },
  { key: "execution", heading: "Execution and leadership approach" },
  { key: "outcomes", heading: "Measurable outcomes" },
  { key: "stack", heading: "Technology stack" },
  { key: "lessons", heading: "Key lessons" },
] as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: "eve-learning-assistant",
    title: "EVE and the Learning Assistant",
    company: "Mindvalley",
    period: "Mar 2025 – Jun 2026",
    role: "Engineering Manager, AI & Innovation",
    team: "4 engineers across web, platform APIs, iOS and Android",
    summary:
      "Took over Mindvalley's AI guide, brought it to mobile, scaled it past 100,000 users and launched an LLM-powered Learning Assistant across 80+ programmes.",
    metrics: [
      { value: "100K+", label: "EVE users (Aug 2025)" },
      { value: "80+", label: "programmes with the Learning Assistant" },
      { value: "3", label: "platforms: web, iOS and Android" },
      { value: "2", label: "engineers named Employee of the Quarter" },
    ],
    stack: ["Elixir / Phoenix", "GraphQL", "iOS", "Android", "Web", "LLM APIs", "Feature flags", "Amplitude"],
    context: [
      "EVE is Mindvalley's AI guide. When I took over the AI & Innovation team in March 2025, it lived on the web only.",
      "The goal was to bring EVE to every platform, make it reliable at scale, and turn it into a learning companion inside Mindvalley's programmes.",
    ],
    challenges: [
      "Taking a web-only AI product to iOS and Android.",
      "Staying reliable as usage grew: the full mobile rollout in May 2025 caused a serious incident.",
      "Keeping multiple chat sessions in sync across web, iOS and Android.",
      "Turning a general AI guide into a Learning Assistant that works inside dozens of programmes.",
    ],
    ownership: [
      "Led the AI & Innovation team: delivery, technical direction and the engineers' growth.",
      "Wrote the product requirements for the Learning Assistant: the entry point, quizzes and summaries.",
      "Stayed hands-on: 61 pull requests to the Elixir/Phoenix platform plus web and iOS work, including multithread chat, suggested and dynamic prompts, nudges after content, feedback tracking and an end-to-end test suite.",
    ],
    collaboration: [
      "Four engineers across web, platform APIs, iOS and Android.",
      "Worked day to day with product, design, delivery and data science partners.",
      "Moved EVE onto data science's shared Learning Assistant API, so both teams built on one service.",
    ],
    decisions: [
      "Rolled out to mobile in stages: an Android tester programme first, then the full rollout.",
      "After the incident, added circuit breakers, connection pools and phased rollouts behind feature flags.",
      "Ran launch-readiness load tests that simulated 100,000 users before shipping multi-chat sessions with cross-device sync.",
    ],
    execution: [
      "Led the postmortem for the mobile incident and turned it into lasting change: architecture fixes and a cross-device QA checklist.",
      "Introduced sprint retrospectives and definitions of ready and done.",
      "Wrote an Engineering Delivery Blueprint covering everything from requirement to rollout.",
    ],
    outcomes: [
      "EVE passed 100,000 users in August 2025.",
      "The Learning Assistant went live in 62 Quests in April 2026 and expanded to 80+ Quests and Mastery programmes.",
      "Two engineers on the team were named Mindvalley's Employee of the Quarter.",
    ],
    lessons: [
      "An incident is only closed when the system changes: architecture, a checklist or an automated test.",
      "AI features need the same release discipline as everything else: staged rollouts, flags and load tests sized for the launch you expect.",
    ],
  },
  {
    slug: "blinklife",
    title: "BlinkLife: from web launch to the app stores",
    company: "Mindvalley",
    period: "Jul – Dec 2026",
    role: "Engineering Manager & Tech Lead",
    team: "An engineering squad and a product designer",
    summary:
      "Led BlinkLife's engineering squad through web, desktop and mobile launches, and made reliability, security and quality checks automatic.",
    metrics: [
      { value: "4", label: "platforms launched: web, desktop, iOS, Android" },
      { value: "4 months", label: "from web launch to the app stores" },
      { value: "280+", label: "pull requests authored in six months" },
      { value: "~700", label: "code reviews" },
    ],
    stack: ["Redis", "MCP", "OAuth 2.1", "Playwright", "Maestro", "PostHog", "Linear"],
    context: [
      "BlinkLife is an AI companion app built on a shared memory and identity service used across several Mindvalley apps.",
      "I joined as engineering manager and tech lead in July 2026, weeks before its web launch.",
    ],
    challenges: [
      "Users were already reporting chat outages before launch.",
      "The roadmap included desktop and mobile launches, in-app purchases and integrations with other Mindvalley apps.",
      "BlinkLife depended on a shared memory service it didn't own, so its failures became BlinkLife's failures.",
    ],
    ownership: [
      "Engineering manager and tech lead for the squad: delivery, architecture and quality.",
      "Wrote the cross-app spec for a group access pass with another Mindvalley app and built the BlinkLife side.",
      "Stayed hands-on: 280+ pull requests authored and around 700 code reviews in six months.",
    ],
    collaboration: [
      "A squad of engineers and a product designer.",
      "Worked with another Mindvalley app team on the group access pass, and shared an error-ownership report with the platform team.",
    ],
    decisions: [
      "Stabilised chat with a Redis turn lock, a circuit breaker around the shared memory service, truncation detection and idempotent tool calls.",
      "Made the app degrade gracefully when dependencies fail, replacing generic 500s with clear, typed errors.",
      "Built a BlinkLife MCP server with OAuth 2.1, so members can connect BlinkLife to Claude in one click.",
      "Tested the cross-app access pass end to end with a rerunnable Playwright suite.",
    ],
    execution: [
      "Fixed chat stability within days of joining, then shipped the web launch (July), a desktop app with auto-update (August), and iOS and Android with in-app purchases (October).",
      "Led a security sweep and added a security lane to staging end-to-end tests that files its own findings.",
      "Set up an operating rhythm: daily error and support triage, plus weekly and monthly reviews.",
    ],
    outcomes: [
      "BlinkLife launched on web, desktop, the App Store and Google Play within four months.",
      "Graceful degradation, typed errors and daily triage brought customer-facing errors down steadily after each launch.",
      "November 2026 was the squad's most productive month, and an engineer on the squad was named Employee of the Quarter.",
    ],
    lessons: [
      "Stabilise before you scale: reliability work came before the launches, not after them.",
      "Automate the checks you care about. Tests, security scans and triage that run on their own keep standards up while the team ships fast.",
    ],
  },
  {
    slug: "workway-microsoft-teams",
    title: "Workway on Microsoft Teams and Copilot",
    company: "Mindvalley",
    period: "Aug 2024 – Apr 2025",
    role: "Engineering Manager & Delivery Lead",
    team: "Mindvalley's B2B team, with Microsoft's partner team",
    summary:
      "Led Mindvalley's B2B app inside Microsoft Teams and Microsoft 365 Copilot through Microsoft's store validation and enterprise readiness.",
    metrics: [
      { value: "18", label: "validation issues resolved" },
      { value: "Nov 2024", label: "approved for the Teams Store" },
      { value: "16", label: "pull requests of my own" },
      { value: "2", label: "Microsoft tenants on v2.0.2" },
    ],
    stack: ["Microsoft Teams", "Microsoft 365 Copilot", "Declarative agents", "Microsoft Graph", "SAML / Okta SSO"],
    context: [
      "Workway brings Mindvalley's programmes, meditations and soundscapes into Microsoft Teams for business customers.",
      "I joined after version 1.0, as Microsoft 365 Copilot opened up to third-party agents.",
    ],
    challenges: [
      "Passing Microsoft's validation for Workway as a Copilot declarative agent.",
      "Enterprise customers asked for single sign-on and security assurances before rolling it out.",
      "Bringing Mindvalley's own recommendations into Copilot.",
    ],
    ownership: [
      "Engineering manager and delivery lead for Workway.",
      "Day-to-day contact for Microsoft's technical partner manager: weekly syncs, preview features and the roadmap.",
      "Ran the SAML/Okta single sign-on workstream.",
      "Stayed hands-on with 16 pull requests covering layout, the player and in-meeting support.",
    ],
    collaboration: [
      "Worked closely with Microsoft's partner team through validation and launch.",
      "Partnered with data science on recommendation APIs for Copilot.",
      "Handed the product to another team with architecture diagrams, documentation and the right Microsoft contacts.",
    ],
    decisions: [
      "Built Workway as a Copilot declarative agent on Microsoft Graph.",
      "Played content inside Teams instead of sending people to an external browser, one of the validation issues.",
      "Documented the Teams authentication and data-exchange flows for enterprise security reviews.",
    ],
    execution: [
      "Tracked and closed 18 validation issues with Microsoft, one by one, through to approval.",
      "Kept a weekly rhythm with Microsoft so preview features and roadmap changes reached the team early.",
    ],
    outcomes: [
      "Workway was approved for the Microsoft Teams Store as a Copilot app on 4 November 2024, with Copilot support live two days later.",
      "Version 2.0.2 shipped to both Mindvalley tenants in February 2025.",
      "The team that took over received documentation, diagrams and the right Microsoft contacts.",
    ],
    lessons: [
      "With a platform partner, the relationship is part of the delivery plan: a weekly sync with Microsoft kept validation moving.",
      "Enterprise readiness is documentation as much as code. Clear auth and data-flow write-ups answer security reviews before they stall a deal.",
    ],
  },
  {
    slug: "danica-pension",
    title: "Danica Pension: enterprise delivery for pension and insurance",
    company: "Danica Pension",
    via: "Inscale Asia",
    period: "Jun 2018 – Aug 2024",
    role: "Development Team Lead, after Senior Software Engineer and Scrum Master",
    team: "About 10 engineers in Kuala Lumpur, working with Copenhagen HQ",
    summary:
      "Six years on Danica Pension's digital platforms: modernising legacy modules, moving towards microservices and React, and leading about 10 engineers.",
    metrics: [
      { value: "6 years", label: "on Danica's pension and insurance platforms" },
      { value: "~10", label: "engineers led as Development Team Lead" },
      { value: "2", label: "locations: Copenhagen HQ and Kuala Lumpur" },
      { value: "3", label: "roles: engineer, scrum master and team lead" },
    ],
    stack: [".NET", "React", "Microservices", "RabbitMQ", "Azure", "Scrum"],
    context: [
      "Danica Pension provides pension, life insurance and financial services in Denmark. I worked on its platforms from Kuala Lumpur through Inscale Asia, from June 2018 to August 2024.",
      "Most of that time I was a core contributor to Danica Digital Next Generation, building web and mobile solutions for pension, life and insurance customers.",
    ],
    challenges: [
      "Legacy modules that needed modernising.",
      "Moving the architecture towards microservices and a React front end.",
      "Delivering customer self-service and policy management in the flagship customer portal.",
      "Keeping engineering aligned between Copenhagen headquarters and the Kuala Lumpur team.",
    ],
    ownership: [
      "Senior Software Engineer (Jun 2018 – May 2022): built web and mobile solutions for pension, life and insurance customers.",
      "Scrum Master (Jun 2018 – Jan 2020), alongside engineering work.",
      "Development Team Lead (May 2022 – Aug 2024): led a team of about 10 engineers, owning delivery and technical direction.",
    ],
    collaboration: [
      "About 10 engineers in Kuala Lumpur, working with product and engineering at Copenhagen headquarters.",
      "Coached and onboarded engineers, and partnered on hiring and team scaling.",
    ],
    decisions: [
      "Modernised legacy modules.",
      "Moved the architecture towards microservices and a React front end.",
    ],
    execution: [
      "As Scrum Master, ran the team's agile ceremonies and delivery rhythm.",
      "As team lead, aligned priorities and engineering practices between Copenhagen and Kuala Lumpur.",
      "Mentored engineers and helped them grow; completed Danica's Managers Accelerator Programme.",
    ],
    outcomes: [
      "Delivered self-service and policy-management features for Danica's flagship customer portal.",
      "Contributed to Danica Digital Next Generation from 2018 to 2024.",
      "Grew from senior engineer to scrum master to development team lead on the same programme.",
    ],
    lessons: [
      "In financial services, modernisation has to happen while the platform keeps serving customers.",
      "Distributed teams need deliberate alignment: shared priorities and practices matter more than shared time zones.",
    ],
  },
  {
    slug: "ai-native-engineering",
    title: "Making engineering teams AI-native",
    company: "Mindvalley",
    period: "2025 – 2026",
    role: "Engineering Manager",
    team: "My teams, then engineering-wide through the AI task force",
    summary:
      "Moved my teams from early AI-assistant use to an agent-first way of building, with a playbook, purpose-built agents and automated quality gates.",
    metrics: [
      { value: "5", label: "agents and automated routines in daily use" },
      { value: "Every PR", label: "on BlinkLife reviewed by AI, behind a quality gate" },
      { value: "~30", label: "repositories reviewed weekly by an architecture agent" },
      { value: "4,600+", label: "Claude Code prompts of my own in 2026" },
    ],
    stack: ["Claude Code", "Cursor", "MCP", "Python", "GitHub Actions", "Playwright", "Maestro"],
    context: [
      "By early 2025 my engineers were already using Cursor and Claude as assistants.",
      "The bigger opportunity was to change how the team builds software: agents take the repetitive work, and engineers focus on design, review and judgement.",
    ],
    challenges: [
      "Moving beyond ad-hoc assistant use to a repeatable, team-wide way of working.",
      "Letting agents act on real code without lowering the quality bar.",
      "Hiring for a role that was changing: AI engineers who work this way from day one.",
    ],
    ownership: [
      "Wrote an AI-native engineering playbook: operating model, delivery workflow, platform guides, prompt templates, an AI-native definition of done, and a pilot framework with metrics.",
      "Designed and built the agents and routines myself.",
      "Practised what I taught: more than 4,600 Claude Code prompts across 586 sessions in 2026.",
    ],
    collaboration: [
      "Joined the company's AI task force, ran an AI-maturity assessment across levels L1–L4, and helped roll Claude Code out to every engineer.",
      "Changed hiring for AI engineers with a new interview plan and question bank, and a four-hour build challenge in place of the take-home test.",
    ],
    decisions: [
      "A Jira-to-PR agent turns a labelled ticket into a pull request with code, tests and documentation, leaving engineers as reviewers.",
      "A weekly chief-architect agent reads around 30 repositories, writes architecture briefs and insights, and keeps an architecture memory.",
      "Automated review on every pull request, with a quality gate and guarded auto-merge. Sensitive changes such as auth, migrations and workflows still need a human.",
    ],
    execution: [
      "Introduced the change through a pilot framework with metrics, alongside the playbook.",
      "Set up daily triage routines that check production errors and the support inbox against the backlog and the code, then post a summary.",
    ],
    outcomes: [
      "Five agents and automated routines in daily use.",
      "Every pull request on BlinkLife reviewed by AI behind a quality gate.",
      "Reviews, triage, end-to-end testing and security checks run automatically, so engineers spend their time on design and review.",
    ],
    lessons: [
      "Adoption follows example: leaders who use the tools every day make the change credible.",
      "Guardrails make autonomy possible. Quality gates and human review for sensitive changes are what let agents do more.",
    ],
  },
];

/** Shown on the home page, in this order. */
export const featuredSlugs = ["eve-learning-assistant", "blinklife", "workway-microsoft-teams", "danica-pension"];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
