import Link from "next/link";
import { Container } from "@/components/container";
import { JournalCard, FeaturedEntry } from "@/components/journal/journal-card";
import { JournalHero } from "@/components/journal/journal-hero";
import { CategoryNav, MonthStrip } from "@/components/journal/journal-nav";
import { journal } from "@/data/journal";
import { getJournalEntries, getJournalYears } from "@/lib/journal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: journal.title,
  description: journal.description,
  path: "/journal/",
  image: "/og/journal.png",
});

export default function JournalPage() {
  const entries = getJournalEntries();
  const years = getJournalYears();
  const [latest] = entries;

  return (
    <>
      <JournalHero eyebrow={journal.title} title={journal.headline} intro={journal.intro}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          <span>
            {entries.length} {entries.length === 1 ? "entry" : "entries"} · {years.length} {years.length === 1 ? "year" : "years"}
          </span>
          <a href="/journal/feed.xml" className="text-accent hover:underline">
            RSS feed
          </a>
        </div>
      </JournalHero>

      <Container className="py-14 sm:py-20">
        {latest ? <FeaturedEntry entry={latest} /> : <p className="text-muted">The first entry is on its way.</p>}

        <section aria-labelledby="browse-title" className="mt-16 sm:mt-20">
          <h2 id="browse-title" className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Browse by category
          </h2>
          <div className="mt-4">
            <CategoryNav />
          </div>
        </section>

        <p className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted sm:mt-20">Archive</p>
        <div className="mt-6 space-y-20">
          {years.map((group) => (
            <section key={group.year} aria-labelledby={`year-${group.year}`} className="lg:grid lg:grid-cols-[9rem_1fr] lg:gap-10">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <h2 id={`year-${group.year}`} className="text-5xl font-semibold tracking-[-0.04em] text-gradient sm:text-6xl">
                  <Link href={`/journal/${group.year}/`} className="hover:opacity-80">
                    {group.year}
                  </Link>
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  {group.entries.length} {group.entries.length === 1 ? "entry" : "entries"}
                </p>
              </div>
              <div className="mt-6 lg:mt-0">
                <MonthStrip group={group} />
                {/* The latest entry is already featured above. */}
                {group.entries.some((e) => e !== latest) ? (
                  <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                    {group.entries
                      .filter((e) => e !== latest)
                      .map((entry) => (
                        <li key={entry.href}>
                          <JournalCard entry={entry} />
                        </li>
                      ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
