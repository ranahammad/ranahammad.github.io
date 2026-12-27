import type { ReactNode } from "react";
import { Container } from "../container";

/** The large page header used across the journal. */
export function JournalHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] size-[36rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-2), transparent 65%)" }}
      />
      <Container className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-7xl">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">{intro}</p> : null}
        {children}
      </Container>
    </header>
  );
}
