import Link from "next/link";
import { getJournalCategory } from "@/data/journal";
import { formatJournalDate, type JournalEntry } from "@/lib/journal";
import { ArrowRightIcon } from "../icons";
import { JournalCover } from "./journal-cover";

export function CategoryChips({ entry, linked = false }: { entry: JournalEntry; linked?: boolean }) {
  return (
    <ul aria-label="Categories" className="flex flex-wrap gap-2">
      {entry.categories.map((slug) => {
        const label = getJournalCategory(slug)?.label ?? slug;
        const cls = "rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted";
        return (
          <li key={slug}>
            {linked ? (
              <Link href={`/journal/category/${slug}/`} className={`${cls} inline-block transition-colors hover:border-accent/60 hover:text-foreground`}>
                {label}
              </Link>
            ) : (
              <span className={cls}>{label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function EntryMeta({ entry }: { entry: JournalEntry }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
      <span className="text-accent">{entry.kind === "monthly" ? "Monthly log" : "Year in review"}</span>
      <span aria-hidden="true"> · </span>
      <time dateTime={entry.date}>{formatJournalDate(entry.date)}</time>
      <span aria-hidden="true"> · </span>
      {entry.readingMinutes} min read
      {entry.draft ? <span className="ml-2 rounded bg-amber-400/15 px-1.5 py-0.5 text-amber-300">Draft</span> : null}
    </p>
  );
}

/** A card for archive grids. The whole card is the link; categories stay plain text inside it. */
export function JournalCard({ entry, headingLevel = 3 }: { entry: JournalEntry; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-accent/50">
      <JournalCover entry={entry} />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <EntryMeta entry={entry} />
        <Heading className="mt-3 text-xl font-semibold tracking-tight text-balance">
          <Link href={entry.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none group-has-[:focus-visible]:underline">
            {entry.title}
          </Link>
        </Heading>
        <p className="mt-2 leading-7 text-muted">{entry.summary}</p>
        <div className="mt-auto pt-5">
          <CategoryChips entry={entry} />
        </div>
      </div>
    </article>
  );
}

/** The large "latest entry" panel at the top of the journal. */
export function FeaturedEntry({ entry, label = "Latest entry" }: { entry: JournalEntry; label?: string }) {
  return (
    <article className="group relative grid items-center gap-8 rounded-3xl border border-border bg-surface p-3 transition-colors hover:border-accent/50 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
      <JournalCover entry={entry} size="feature" priority />
      <div className="px-3 pb-5 lg:px-0 lg:pb-0 lg:pr-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2">{label}</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          <Link href={entry.href} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none group-has-[:focus-visible]:underline">
            {entry.title}
          </Link>
        </h2>
        {entry.subtitle ? <p className="mt-3 text-lg leading-7 text-foreground/80">{entry.subtitle}</p> : null}
        <p className="mt-4 leading-7 text-muted">{entry.summary}</p>
        <div className="mt-6">
          <EntryMeta entry={entry} />
        </div>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          Read the entry
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
