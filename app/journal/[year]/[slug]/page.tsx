import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { CategoryChips, EntryMeta } from "@/components/journal/journal-card";
import { JournalCover } from "@/components/journal/journal-cover";
import { site } from "@/data/site";
import { getAdjacentEntries, getJournalEntries, getJournalEntry } from "@/lib/journal";
import { pageMetadata } from "@/lib/metadata";

// Only the Markdown files in /logs exist as pages (required for static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return getJournalEntries().map((e) => ({ year: e.year, slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[year]/[slug]">) {
  const { year, slug } = await params;
  const entry = getJournalEntry(year, slug);
  if (!entry) return {};
  const metadata = pageMetadata({
    title: entry.title,
    description: entry.summary,
    path: entry.href,
    image: `/og/journal/${entry.year}-${entry.slug}.png`,
    type: "article",
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: entry.date, authors: [site.name] },
  };
}

export default async function JournalEntryPage({ params }: PageProps<"/journal/[year]/[slug]">) {
  const { year, slug } = await params;
  const entry = getJournalEntry(year, slug);
  if (!entry) notFound();
  const { newer, older } = getAdjacentEntries(entry);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.date,
    url: `${site.url}${entry.href}`,
    image: `${site.url}/og/journal/${entry.year}-${entry.slug}.png`,
    author: { "@type": "Person", name: site.name, url: site.url },
    isPartOf: { "@type": "Blog", name: `${site.name} · Journal`, url: `${site.url}/journal/` },
  };

  return (
    <article>
      <header className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <Container className="relative pt-12 pb-10 sm:pt-16 sm:pb-14">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/journal/" className="hover:text-foreground">
                  Journal
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/journal/${entry.year}/`} className="hover:text-foreground">
                  {entry.year}
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-7xl">{entry.title}</h1>
          {entry.subtitle ? (
            <p className="mt-5 max-w-3xl text-xl leading-8 text-foreground/80 sm:text-2xl sm:leading-9">{entry.subtitle}</p>
          ) : null}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <EntryMeta entry={entry} />
            <CategoryChips entry={entry} linked />
          </div>
          <div className="mt-10">
            <JournalCover entry={entry} size="hero" priority />
          </div>
        </Container>
      </header>

      <Container className="py-14 sm:py-20">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
          <div className="journal-prose min-w-0" dangerouslySetInnerHTML={{ __html: entry.html }} />

          {entry.headings.length > 1 ? (
            <aside className="mt-14 lg:mt-0">
              <nav aria-label="In this entry" className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">In this entry</p>
                <ol className="mt-4 space-y-2 text-sm">
                  {entry.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="block leading-6 text-muted transition-colors hover:text-foreground">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <Link href={`/journal/${entry.year}/`} className="mt-5 block border-t border-border pt-4 text-sm font-medium text-accent hover:underline">
                  More from {entry.year}
                </Link>
              </nav>
            </aside>
          ) : null}
        </div>

        <nav aria-label="More journal entries" className="mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          {older ? (
            <Link href={older.href} className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                <ArrowLeftIcon /> Older
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-accent">{older.title}</span>
            </Link>
          ) : (
            <Link href="/journal/" className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                <ArrowLeftIcon /> Journal
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-accent">All entries</span>
            </Link>
          )}
          {newer ? (
            <Link href={newer.href} className="group rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-accent/50">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Newer <ArrowRightIcon />
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-accent">{newer.title}</span>
            </Link>
          ) : null}
        </nav>
      </Container>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
