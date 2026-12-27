import type { JournalEntry } from "@/lib/journal";

/** Colour pairs for the typographic covers: yearly reviews use the site's own accents. */
const MONTH_TINTS: [string, string][] = [
  ["#38bdf8", "#a78bfa"],
  ["#fb7185", "#f59e0b"],
  ["#a3e635", "#5eead4"],
  ["#f472b6", "#a78bfa"],
  ["#5eead4", "#38bdf8"],
  ["#fbbf24", "#fb7185"],
  ["#34d399", "#a3e635"],
  ["#818cf8", "#f472b6"],
  ["#f59e0b", "#5eead4"],
  ["#fb923c", "#a78bfa"],
  ["#a78bfa", "#38bdf8"],
  ["#5eead4", "#a78bfa"],
];

export function coverTint(entry: Pick<JournalEntry, "kind" | "month">): [string, string] {
  return entry.kind === "monthly" && entry.month ? MONTH_TINTS[entry.month - 1] : ["#5eead4", "#a78bfa"];
}

/**
 * An entry's cover: its own image when the front matter names one, otherwise a
 * typographic cover built from the period ("2026", or "01" for January).
 */
export function JournalCover({
  entry,
  size = "card",
  priority = false,
}: {
  entry: JournalEntry;
  size?: "card" | "feature" | "hero";
  priority?: boolean;
}) {
  const frame =
    size === "hero"
      ? "aspect-[16/9] sm:aspect-[21/9] rounded-3xl"
      : size === "feature"
        ? "aspect-[16/10] rounded-2xl"
        : "aspect-[16/10] rounded-xl";

  if (entry.cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={entry.cover.src}
        alt={entry.cover.alt}
        width={entry.cover.width}
        height={entry.cover.height}
        loading={priority ? "eager" : "lazy"}
        className={`${frame} w-full border border-border object-cover`}
      />
    );
  }

  const [a, b] = coverTint(entry);
  const big = entry.kind === "monthly" ? String(entry.month).padStart(2, "0") : entry.year;
  const label = entry.kind === "monthly" ? entry.periodLabel : "Year in review";
  const numeral =
    size === "hero"
      ? "text-[clamp(5rem,22vw,15rem)]"
      : size === "feature"
        ? "text-[clamp(4.5rem,14vw,9rem)]"
        : "text-[clamp(3.5rem,9vw,5.5rem)]";

  return (
    <div
      aria-hidden="true"
      className={`${frame} relative isolate w-full overflow-hidden border border-border bg-surface`}
      style={{
        backgroundImage: `radial-gradient(120% 90% at 100% 0%, ${a}38, transparent 55%), radial-gradient(90% 80% at 0% 100%, ${b}30, transparent 60%)`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:none]" />
      <div className="absolute inset-0 flex flex-col justify-between p-[6%]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/70 sm:text-xs">
          <span>Journal</span>
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full" style={{ background: a }} />
            {entry.kind === "monthly" ? "Monthly log" : "Annual"}
          </span>
        </div>
        <div>
          <p
            className={`${numeral} font-semibold leading-[0.85] tracking-[-0.06em]`}
            style={{
              backgroundImage: `linear-gradient(100deg, ${a}, ${b})`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {big}
          </p>
          <p className="mt-2 text-sm font-medium text-foreground/80 sm:text-base">{label}</p>
        </div>
      </div>
    </div>
  );
}
