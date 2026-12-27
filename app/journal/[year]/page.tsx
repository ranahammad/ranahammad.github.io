import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ArrowLeftIcon } from "@/components/icons";
import { FeaturedEntry, JournalCard } from "@/components/journal/journal-card";
import { JournalHero } from "@/components/journal/journal-hero";
import { MonthStrip } from "@/components/journal/journal-nav";
import { getJournalYears } from "@/lib/journal";
import { pageMetadata } from "@/lib/metadata";

// Only years with at least one entry exist (required for static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return getJournalYears().map((g) => ({ year: g.year }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[year]">) {
  const { year } = await params;
  return pageMetadata({
    title: `Journal ${year}`,
    description: `Rana Hammad Hussain's ${year} journal: monthly logs and the year in review.`,
    path: `/journal/${year}/`,
    image: "/og/journal.png",
  });
}

export default async function JournalYearPage({ params }: PageProps<"/journal/[year]">) {
  const { year } = await params;
  const years = getJournalYears();
  const group = years.find((g) => g.year === year);
  if (!group) notFound();

  const months = [...group.months].reverse();

  return (
    <>
      <JournalHero
        eyebrow={`Journal · ${group.entries.length} ${group.entries.length === 1 ? "entry" : "entries"}`}
        title={year}
        intro={[
          group.review ? "The year in review" : null,
          group.months.length > 0 ? `${group.months.length} monthly ${group.months.length === 1 ? "log" : "logs"}` : null,
        ]
          .filter(Boolean)
          .join(" and ")
          .concat(".")}
      >
        <Link href="/journal/" className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
          <ArrowLeftIcon />
          All journal entries
        </Link>
      </JournalHero>

      <Container className="py-14 sm:py-20">
        <MonthStrip group={group} />

        {group.review ? (
          <div className="mt-12">
            <FeaturedEntry entry={group.review} label={`The ${year} review`} />
          </div>
        ) : null}

        {months.length > 0 ? (
          <section aria-labelledby="months-title" className="mt-16">
            <h2 id="months-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Monthly logs
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {months.map((entry) => (
                <li key={entry.href}>
                  <JournalCard entry={entry} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {years.length > 1 ? (
          <nav aria-label="Other years" className="mt-16 border-t border-border pt-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Other years</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {years
                .filter((g) => g.year !== year)
                .map((g) => (
                  <li key={g.year}>
                    <Link href={`/journal/${g.year}/`} className="text-2xl font-semibold tracking-tight text-muted hover:text-foreground">
                      {g.year}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        ) : null}
      </Container>
    </>
  );
}
