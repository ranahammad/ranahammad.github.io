export type ExpertiseGroup = {
  title: string;
  summary: string;
  skills: string[];
};

export const expertise: ExpertiseGroup[] = [
  {
    title: "Engineering leadership",
    summary: "Building teams that deliver predictably and grow while they do it.",
    skills: [
      "Team leadership",
      "Hiring & onboarding",
      "Agile delivery",
      "Distributed teams (APAC/EMEA)",
      "Postmortems",
      "Cross-functional alignment",
    ],
  },
  {
    title: "AI engineering",
    summary: "Shipping LLM-powered products and agent-driven engineering workflows.",
    skills: [
      "LLM product integration",
      "AI agents & automation",
      "Model Context Protocol (MCP)",
      "Claude Code",
      "Cursor & Copilot",
      "AI-native workflows",
    ],
  },
  {
    title: "Architecture & backend",
    summary: "Designing APIs and services that stay up when their dependencies don't.",
    skills: [
      "API design (GraphQL, REST)",
      "Elixir / Phoenix",
      ".NET",
      "Node.js",
      "Microservices",
      "Redis & RabbitMQ",
      "Resilience patterns",
      "Azure",
    ],
  },
  {
    title: "Mobile, web & quality",
    summary: "Full-stack delivery across platforms, with quality and security built in.",
    skills: [
      "iOS & Android",
      "React & React Native",
      "Microsoft Teams apps",
      "End-to-end testing",
      "Playwright & Maestro",
      "Security reviews",
      "Product analytics",
    ],
  },
];
