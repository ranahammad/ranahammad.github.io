import type { Position } from "@/data/experience";
import { TagList } from "./tag";

export function ExperienceTimeline({ items }: { items: Position[] }) {
  return (
    <ol className="relative space-y-12 border-l border-border pl-6 sm:pl-10">
      {items.map((position) => (
        <li key={position.company} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-accent bg-background sm:-left-[47px]"
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold tracking-tight">
              {position.company}
              {position.via ? (
                <span className="ml-2 text-sm font-normal text-muted">via {position.via}</span>
              ) : null}
            </h3>
            <p className="font-mono text-sm text-muted">
              {position.period} · {position.location}
            </p>
          </div>
          <ul className="mt-3 space-y-1">
            {position.roles.map((role) => (
              <li key={role.title + role.period} className="flex flex-wrap gap-x-3 text-sm">
                <span className="font-medium text-foreground">{role.title}</span>
                <span className="text-muted">{role.period}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl leading-7 text-muted">{position.summary}</p>
          {position.stats ? (
            <dl className="mt-6 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
              {position.stats.map((s) => (
                <div key={s.label} className="bg-surface p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold tracking-tight text-gradient">{s.value}</span>
                    <span className="mt-1 block text-xs leading-5 text-muted">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          <ul className="mt-4 max-w-3xl space-y-2">
            {position.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-7">
                <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <TagList items={position.tags} label={`Technologies at ${position.company}`} />
          </div>
        </li>
      ))}
    </ol>
  );
}
