import Link from "next/link";
import { contact, site } from "@/data/site";
import { Container } from "./container";
import { AwardIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 text-sm text-muted">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
        <ul className="flex items-center gap-2">
          <li>
            <a href={`mailto:${contact.email}`} aria-label="Email" className="grid size-11 place-items-center rounded-md hover:text-foreground">
              <MailIcon />
            </a>
          </li>
          <li>
            <a href={contact.linkedin} aria-label="LinkedIn" rel="me noopener" target="_blank" className="grid size-11 place-items-center rounded-md hover:text-foreground">
              <LinkedInIcon />
            </a>
          </li>
          <li>
            <a href={contact.github} aria-label="GitHub" rel="me noopener" target="_blank" className="grid size-11 place-items-center rounded-md hover:text-foreground">
              <GitHubIcon />
            </a>
          </li>
          <li>
            <Link href="/certifications/" aria-label="Certifications" title="Certifications" className="grid size-11 place-items-center rounded-md hover:text-foreground">
              <AwardIcon />
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
