import { site } from "@/data/site";
import { Container } from "./container";
import { NavLinks } from "./nav-links";
import { LookSwitcher } from "./look";
import { HomeLink } from "./home-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6">
        <HomeLink className="group flex items-center gap-3" label={`${site.name}, home`}>
          <span className="grid size-9 place-items-center rounded-lg border border-border bg-surface font-mono text-sm font-semibold text-accent transition-colors group-hover:border-accent/60">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium min-[360px]:inline">{site.name}</span>
        </HomeLink>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label="Main">
            <NavLinks />
          </nav>
          <LookSwitcher />
        </div>
      </Container>
    </header>
  );
}
