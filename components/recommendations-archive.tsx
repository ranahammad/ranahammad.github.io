"use client";

import { useState } from "react";
import {
  recommendationCategories,
  type Recommendation,
  type RecommendationCategory,
} from "@/data/recommendations";
import { RecommendationCard } from "./recommendation-card";

const INITIAL = 6;

/** Every recommendation, filterable by category, with the list collapsed to a few at first. */
export function RecommendationsArchive({ items }: { items: Recommendation[] }) {
  const [filter, setFilter] = useState<RecommendationCategory | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const filtered = filter === "all" ? items : items.filter((r) => r.categories.includes(filter));
  const visible = expanded ? filtered : filtered.slice(0, INITIAL);

  const chip = (id: RecommendationCategory | "all", label: string, count: number) => (
    <li key={id}>
      <button
        type="button"
        aria-pressed={filter === id}
        onClick={() => setFilter(id)}
        className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors ${
          filter === id
            ? "border-accent bg-accent/10 text-foreground"
            : "border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
        }`}
      >
        {label}
        <span className="ml-2 font-mono text-xs text-muted">{count}</span>
      </button>
    </li>
  );

  return (
    <div>
      <ul aria-label="Filter recommendations" className="flex flex-wrap gap-2">
        {chip("all", "All", items.length)}
        {recommendationCategories.map((c) =>
          chip(c.id, c.label, items.filter((r) => r.categories.includes(c.id)).length),
        )}
      </ul>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {filtered.length} recommendations
      </p>
      <ul className="mt-8 grid items-start gap-5 md:grid-cols-2">
        {visible.map((rec) => (
          <li key={rec.id}>
            <RecommendationCard rec={rec} />
          </li>
        ))}
      </ul>
      {filtered.length > INITIAL ? (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="mt-8 inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 text-sm font-medium transition-colors hover:border-accent/60"
        >
          {expanded ? "Show fewer" : `Show all ${filtered.length} recommendations`}
        </button>
      ) : null}
    </div>
  );
}
