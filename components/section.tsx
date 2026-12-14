import type { ReactNode } from "react";
import { Container } from "./container";
import { ChevronDownIcon } from "./icons";

/**
 * A page section that readers can collapse. Open by default, so the content is
 * visible and indexable; the heading is the toggle. Built on <details>, so it
 * works without JavaScript.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16 transition-[padding] sm:py-20 has-[details:not([open])]:py-10 sm:has-[details:not([open])]:py-12">
      <Container>
        <details open className="group/section">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-xl [&::-webkit-details-marker]:hidden">
            <span className="block">
              <span className="block font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</span>
              <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {title}
              </h2>
              {intro ? <span className="mt-4 block max-w-2xl text-lg leading-8 text-muted">{intro}</span> : null}
            </span>
            <span
              aria-hidden="true"
              className="mt-7 grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface text-muted transition-colors group-hover/section:border-accent/60 group-hover/section:text-accent"
            >
              <ChevronDownIcon className="size-5 -rotate-90 transition-transform group-open/section:rotate-0" />
            </span>
          </summary>
          <div className="mt-12">{children}</div>
        </details>
      </Container>
    </section>
  );
}
