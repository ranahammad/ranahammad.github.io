import type { ReactNode } from "react";
import { Container } from "./container";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <Container className="relative pt-14 pb-14 sm:pt-20 sm:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{intro}</p> : null}
        {children}
      </Container>
    </header>
  );
}
