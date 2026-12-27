/**
 * Journal settings and categories. The entries themselves are Markdown files in
 * /logs/<year>/ (see logs/README.md); lib/journal.ts reads them at build time.
 */

export const journal = {
  title: "Journal",
  headline: "Notes from the workbench",
  intro:
    "Monthly logs and yearly reviews: what I built, what I tested, what I learned and what I deliberately stopped. Written for future me first, shared in case it helps you.",
  description:
    "Rana Hammad Hussain's journal: monthly logs and yearly reviews on engineering, AI, projects, learning and creative experiments.",
};

export const journalCategories = [
  {
    slug: "engineering",
    label: "Engineering",
    description: "Architecture, delivery and how teams build software.",
  },
  {
    slug: "ai",
    label: "AI",
    description: "Agents, AI-assisted development and AI products.",
  },
  {
    slug: "projects",
    label: "Projects",
    description: "What moved forward on the things I'm building.",
  },
  {
    slug: "learning",
    label: "Learning",
    description: "Courses, certifications and skills, and where they got applied.",
  },
  {
    slug: "creative-experiments",
    label: "Creative Experiments",
    description: "Content, video and side quests that don't fit anywhere else.",
  },
] as const;

export type JournalCategory = (typeof journalCategories)[number];
export type JournalCategorySlug = JournalCategory["slug"];

export function getJournalCategory(slug: string): JournalCategory | undefined {
  return journalCategories.find((c) => c.slug === slug);
}
