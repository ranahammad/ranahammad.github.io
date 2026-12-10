import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "./container";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
          <span className="grid size-9 place-items-center rounded-lg border border-border bg-surface font-mono text-sm font-semibold text-accent transition-colors group-hover:border-accent/60">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">{site.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm text-muted sm:gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-2 py-2 transition-colors hover:text-foreground sm:px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
