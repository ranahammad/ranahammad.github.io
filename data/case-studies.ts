/**
 * Case studies shown on the home page and at /work/<slug>/.
 * Source: Rana's Mindvalley career retrospective (kept private, not in this repo).
 * Colleague names, internal tool names and security specifics are left out on purpose.
 */

export type Metric = { value: string; label: string };

export type CaseStudySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  metrics: Metric[];
  stack: string[];
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "eve-learning-assistant",
    title: "EVE and the Learning Assistant",
    company: "Mindvalley",
    period: "Mar 2025 – Jun 2026",
    role: "Engineering Manager, AI & Innovation",
    summary:
      "Took over Mindvalley's AI guide, brought it to mobile, scaled it past 100,000 users and launched an LLM-powered Learning Assistant across 80+ programmes.",
    metrics: [
      { value: "100K+", label: "EVE users (Aug 2025)" },
      { value: "80+", label: "programmes with the Learning Assistant" },
      { value: "99.93%", label: "Learning Assistant uptime" },
      { value: "92%", label: "positive user feedback" },
    ],
    stack: ["Elixir / Phoenix", "GraphQL", "iOS", "Android", "Web", "LLM APIs", "Feature flags", "Amplitude"],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "EVE is Mindvalley's AI guide. When I took over the AI & Innovation team in March 2025, it lived on the web. The goal was to bring it to every platform, make it reliable at scale, and turn it into a learning companion inside Mindvalley's programmes.",
          "The team had four engineers across web, platform APIs, iOS and Android, working with product, design, delivery and data science partners.",
        ],
      },
      {
        heading: "What I did",
        bullets: [
          "Brought EVE to iOS and Android: an Android tester programme first, then a full rollout on mobile in May 2025.",
          "When that rollout caused a serious incident, led the postmortem and turned it into lasting change: circuit breakers, connection pools, phased rollouts and a cross-device QA checklist.",
          "Shipped multi-chat sessions with sync across web, iOS and Android, after launch-readiness load tests that simulated 100,000 users.",
          "Wrote the product requirements for the Learning Assistant (entry point, quizzes and summaries) and moved EVE onto data science's shared Learning Assistant API.",
          "Stayed hands-on: 61 pull requests to the Elixir/Phoenix platform plus web and iOS work, including multithread chat, suggested and dynamic prompts, nudges after content, feedback tracking and an end-to-end test suite.",
          "Introduced sprint retrospectives, definitions of ready and done, and an Engineering Delivery Blueprint covering everything from requirement to rollout.",
        ],
      },
      {
        heading: "The outcome",
        bullets: [
          "EVE passed 100,000 users in August 2025.",
          "The Learning Assistant went live in 62 Quests in April 2026 and expanded to 80+ Quests and Mastery programmes, reaching 12,000 users with 92% positive feedback and 99.93% uptime.",
          "Two engineers on the team were named Mindvalley's Employee of the Quarter.",
        ],
      },
    ],
  },
  {
    slug: "blinklife",
    title: "BlinkLife: from web launch to the app stores",
    company: "Mindvalley",
    period: "Jul – Dec 2026",
    role: "Engineering Manager & Tech Lead",
    summary:
      "Led BlinkLife's engineering squad through web, desktop and mobile launches, and made reliability, security and quality checks automatic.",
    metrics: [
      { value: "4", label: "platforms launched: web, desktop, iOS, Android" },
      { value: "93%", label: "fewer customer-facing errors, Oct → Nov" },
      { value: "280+", label: "pull requests authored in six months" },
      { value: "~700", label: "code reviews" },
    ],
    stack: ["Redis", "MCP", "OAuth 2.1", "Playwright", "Maestro", "PostHog", "Linear"],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "BlinkLife is an AI companion app built on a shared memory and identity service used across several Mindvalley apps. I joined as engineering manager and tech lead in July 2026, weeks before its web launch, with a squad of engineers and a product designer.",
          "Users were already reporting chat outages, and the roadmap included desktop and mobile launches, payments and integrations with other apps.",
        ],
      },
      {
        heading: "What I did",
        bullets: [
          "Stabilised chat within days: a Redis turn lock, a circuit breaker around the shared memory service, truncation detection and idempotent tool calls.",
          "Shipped the web launch (July), a desktop app with auto-update (August), and iOS and Android with in-app purchases (October).",
          "Built a BlinkLife MCP server with OAuth 2.1, so members can connect BlinkLife to Claude in one click.",
          "Wrote the cross-app spec for a group access pass with another Mindvalley app, built the BlinkLife side, and tested it end to end with a rerunnable Playwright suite.",
          "Led a security sweep and added a security lane to staging end-to-end tests that files its own findings.",
          "Made the app degrade gracefully when dependencies fail, replacing generic 500s with clear, typed errors.",
          "Set up an operating rhythm: daily error and support triage, an error-ownership report shared with the platform team, and weekly and monthly reviews.",
        ],
      },
      {
        heading: "The outcome",
        bullets: [
          "BlinkLife launched on web, desktop, the App Store and Google Play within four months.",
          "Errors in launch week fell from 415 to 31, and customer-facing errors dropped 93% from October to November.",
          "November 2026 was the squad's most productive month, and an engineer on the squad was named Employee of the Quarter.",
        ],
      },
    ],
  },
  {
    slug: "ai-native-engineering",
    title: "Making engineering teams AI-native",
    company: "Mindvalley",
    period: "2025 – 2026",
    role: "Engineering Manager",
    summary:
      "Moved my teams from early AI-assistant use to an agent-first way of building, with a playbook, purpose-built agents and automated quality gates.",
    metrics: [
      { value: "13.8 → 6.2", label: "days per task" },
      { value: "51.4 → 18.4", label: "days lead time" },
      { value: "~30", label: "repositories reviewed weekly by an architecture agent" },
      { value: "4,600+", label: "Claude Code prompts of my own in 2026" },
    ],
    stack: ["Claude Code", "Cursor", "MCP", "Python", "GitHub Actions", "Playwright", "Maestro"],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "By early 2025 my engineers were already using Cursor and Claude as assistants. The bigger opportunity was to change how the team builds software: letting agents take the repetitive work, while engineers focus on design, review and judgement.",
        ],
      },
      {
        heading: "What I did",
        bullets: [
          "Wrote an AI-native engineering playbook: operating model, delivery workflow, platform guides, prompt templates, an AI-native definition of done, and a pilot framework with metrics.",
          "Joined the company's AI task force, ran an AI-maturity assessment across levels L1–L4, and helped roll Claude Code out to every engineer.",
          "Built a Jira-to-PR agent that turns a labelled ticket into a pull request with code, tests and documentation, leaving engineers as reviewers.",
          "Built a weekly chief-architect agent that reads around 30 repositories, writes architecture briefs and insights, and keeps an architecture memory.",
          "Set up daily triage routines that check production errors and the support inbox against the backlog and the code, then post a summary.",
          "Added automated review on every pull request, with a quality gate and guarded auto-merge. Sensitive changes such as auth, migrations and workflows still need a human.",
          "Changed hiring for AI engineers: a new interview plan and question bank, and a four-hour build challenge in place of the take-home test.",
        ],
      },
      {
        heading: "The outcome",
        bullets: [
          "By May 2026, average task time fell from 13.8 to 6.2 days and lead time from 51.4 to 18.4 days.",
          "Reviews, triage, end-to-end testing and security checks now run automatically, so engineers spend their time on design and review.",
          "I practise what I teach: more than 4,600 Claude Code prompts across 586 sessions in 2026.",
        ],
      },
    ],
  },
  {
    slug: "workway-microsoft-teams",
    title: "Workway on Microsoft Teams and Copilot",
    company: "Mindvalley",
    period: "Aug 2024 – Apr 2025",
    role: "Engineering Manager & Delivery Lead",
    summary:
      "Led Mindvalley's B2B app inside Microsoft Teams and Microsoft 365 Copilot through Microsoft's store validation and enterprise readiness.",
    metrics: [
      { value: "18", label: "validation issues resolved" },
      { value: "Nov 2024", label: "approved for the Teams Store" },
      { value: "16", label: "pull requests of my own" },
      { value: "2", label: "Microsoft tenants on v2.0.2" },
    ],
    stack: ["Microsoft Teams", "Microsoft 365 Copilot", "Declarative agents", "Microsoft Graph", "SAML / Okta SSO"],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Workway brings Mindvalley's programmes, meditations and soundscapes into Microsoft Teams. I joined after version 1.0, as Microsoft 365 Copilot opened up to third-party agents and enterprise customers asked for single sign-on and security assurances.",
        ],
      },
      {
        heading: "What I did",
        bullets: [
          "Steered Microsoft's validation of Workway as a Copilot declarative agent, tracking and closing 18 issues, including playing content inside Teams instead of an external browser.",
          "Acted as the day-to-day contact for Microsoft's technical partner manager: weekly syncs, preview features and the roadmap.",
          "Ran the SAML/Okta single sign-on workstream and documented the Teams authentication and data-exchange flows for enterprise security reviews.",
          "Brought Mindvalley's own recommendations into Copilot, working with data science on recommendation APIs.",
          "Stayed hands-on with 16 pull requests covering layout, the player and in-meeting support, then handed the product to another team with architecture diagrams and contacts.",
        ],
      },
      {
        heading: "The outcome",
        bullets: [
          "Workway was approved for the Microsoft Teams Store as a Copilot app on 4 November 2024, with Copilot support live two days later.",
          "Version 2.0.2 shipped to both Mindvalley tenants in February 2025.",
          "The team that took over received documentation, diagrams and the right Microsoft contacts.",
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
