import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { site } from "@/data/site";
import { journalCategories } from "@/data/journal";
import { getJournalEntries, getJournalYears } from "@/lib/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/work/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/experience/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/recommendations/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/ai-engineering/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/certifications/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}/`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/journal/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...getJournalYears().map((g) => ({
      url: `${site.url}/journal/${g.year}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...journalCategories.map((c) => ({
      url: `${site.url}/journal/category/${c.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...getJournalEntries().map((e) => ({
      url: `${site.url}${e.href}`,
      lastModified: new Date(`${e.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
