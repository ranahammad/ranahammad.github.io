import Link from "next/link";
import { journalCategories, type JournalCategorySlug } from "@/data/journal";
import { getJournalEntriesByCategory, monthName, type JournalYear } from "@/lib/journal";

const chip =
  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors";

/** Category links with entry counts; the current category is highlighted. */
export function CategoryNav({ current }: { current?: JournalCategorySlug }) {
  return (
    <nav aria-label="Journal categories">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href="/journal/"
            aria-current={current ? undefined : "page"}
            className={`${chip} ${current ? "border-border bg-surface hover:border-accent/60" : "border-accent/60 bg-accent/10 text-foreground"}`}
          >
            All entries
          </Link>
        </li>
        {journalCategories.map((c) => {
          const count = getJournalEntriesByCategory(c.slug).length;
          const active = c.slug === current;
          return (
            <li key={c.slug}>
              <Link
                href={`/journal/category/${c.slug}/`}
                aria-current={active ? "page" : undefined}
                className={`${chip} ${active ? "border-accent/60 bg-accent/10 text-foreground" : "border-border bg-surface hover:border-accent/60"}`}
              >
                {c.label}
                <span className="font-mono text-xs text-muted">{count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * The year as twelve months plus the annual review: months with a log link to it,
 * the rest stay quiet. Gives the archive a calendar-like rhythm.
 */
export function MonthStrip({ group }: { group: JournalYear }) {
  const byMonth = new Map(group.months.map((e) => [e.month, e]));
  return (
    <ol aria-label={`${group.year} by month`} className="grid grid-cols-6 gap-1.5 sm:grid-cols-[repeat(12,minmax(0,1fr))_auto]">
      {Array.from({ length: 12 }, (_, i) => {
        const entry = byMonth.get(i + 1);
        const short = monthName(i + 1).slice(0, 3);
        return (
          <li key={i}>
            {entry ? (
              <Link
                href={entry.href}
                title={entry.title}
                className="flex h-12 flex-col items-center justify-center rounded-lg border border-accent/50 bg-accent/10 font-mono text-xs text-foreground transition-colors hover:bg-accent/20"
              >
                {short}
                <span aria-hidden="true" className="mt-1 size-1 rounded-full bg-accent" />
              </Link>
            ) : (
              <span className="flex h-12 flex-col items-center justify-center rounded-lg border border-dashed border-border font-mono text-xs text-muted/60">
                {short}
                <span className="sr-only">: no log</span>
              </span>
            )}
          </li>
        );
      })}
      <li className="col-span-6 sm:col-span-1">
        {group.review ? (
          <Link
            href={group.review.href}
            className="flex h-12 items-center justify-center rounded-lg border border-accent-2/60 bg-accent-2/10 px-4 font-mono text-xs text-foreground transition-colors hover:bg-accent-2/20"
          >
            Year in review
          </Link>
        ) : (
          <span className="flex h-12 items-center justify-center rounded-lg border border-dashed border-border px-4 font-mono text-xs text-muted/60">
            Year in review
            <span className="sr-only">: not yet written</span>
          </span>
        )}
      </li>
    </ol>
  );
}
