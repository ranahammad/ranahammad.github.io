import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { JournalCard } from "@/components/journal/journal-card";
import { JournalHero } from "@/components/journal/journal-hero";
import { CategoryNav } from "@/components/journal/journal-nav";
import { getJournalCategory, journalCategories } from "@/data/journal";
import { getJournalEntriesByCategory } from "@/lib/journal";
import { pageMetadata } from "@/lib/metadata";

// Every category gets a page, even before it has entries.
export const dynamicParams = false;

export function generateStaticParams() {
  return journalCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/category/[category]">) {
  const { category: slug } = await params;
  const category = getJournalCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.label} · Journal`,
    description: `Journal entries about ${category.label.toLowerCase()}: ${category.description}`,
    path: `/journal/category/${category.slug}/`,
    image: "/og/journal.png",
  });
}

export default async function JournalCategoryPage({ params }: PageProps<"/journal/category/[category]">) {
  const { category: slug } = await params;
  const category = getJournalCategory(slug);
  if (!category) notFound();
  const entries = getJournalEntriesByCategory(category.slug);

  return (
    <>
      <JournalHero eyebrow="Journal · Category" title={category.label} intro={category.description}>
        <div className="mt-8">
          <CategoryNav current={category.slug} />
        </div>
      </JournalHero>
      <Container className="py-14 sm:py-20">
        {entries.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <li key={entry.href}>
                <JournalCard entry={entry} headingLevel={2} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-2xl leading-7 text-muted">Nothing in this category yet.</p>
        )}
      </Container>
    </>
  );
}
