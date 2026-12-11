/**
 * Open-source and personal engineering projects for /ai-engineering/.
 * Only projects that show engineering capability, architecture and practical outcomes belong here.
 */

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  /** Short status, e.g. "Milestones 1–3 built". */
  status?: string;
  repoUrl: string;
  /**
   * Show this project on the site, with its GitHub link. Keep `false` while the repo is private:
   * the project is then hidden everywhere (and visitors never hit a 404).
   */
  published: boolean;
};

export const projects: Project[] = [
  {
    slug: "ai-engineering-playbook",
    name: "AI Engineering Playbook",
    tagline: "Practical workflows for AI-assisted software engineering and agentic development.",
    description:
      "Not a prompt collection: a structured operating protocol for disciplined AI-assisted engineering, used to initialise coding agents in real production codebases. The AI assists; the engineer decides.",
    highlights: [
      "Agent initialisation with behavioural guardrails, interaction modes and diff-minimisation rules.",
      "Workflows for large-codebase analysis, AI-assisted feature development and safe refactoring.",
      "An AI testing framework: test-gap analysis, property-based and concurrency testing, and test-generation prompts.",
      "Structured JSON reports, such as refactor-risk and test-gap analyses, as review artefacts in pull requests.",
    ],
    stack: ["Claude", "Cursor", "Elixir", "Kotlin", "Swift", "Vue", "Python"],
    repoUrl: "https://github.com/ranahammad/ai-engineering-playbook",
    published: false,
  },
  {
    slug: "radarclip",
    name: "RadarClip Studio",
    tagline: "A local-first studio that takes short-form video from idea to finished video, with a human approving every step.",
    description:
      "A personal project that runs the whole short-form video workflow in one app: idea, script, voice, captions and a rendered vertical video. AI drafts each step; the creator approves it.",
    highlights: [
      "The creator decides, AI drafts: the creator's opinion is a required input, the model never picks the verdict, and nothing publishes without an explicit action.",
      "Provider-agnostic AI: Anthropic, OpenAI, Gemini, OpenRouter or local Ollama models through the AI SDK, with every model output validated by Zod.",
      "Rule checks block approval: banned phrases, hook rotation and a licence ledger for every asset.",
      "A local media pipeline: text-to-speech, word-level captions with whisper.cpp and Remotion video templates, rendered in background workers.",
    ],
    stack: ["Next.js", "TypeScript", "AI SDK", "Zod", "SQLite", "Remotion", "Vitest"],
    status: "Milestones 1–3 built",
    repoUrl: "https://github.com/ranahammad/radarclip",
    published: false,
  },
];

/** Projects shown on the site. Sections that list projects disappear when this is empty. */
export const publishedProjects = projects.filter((p) => p.published);
