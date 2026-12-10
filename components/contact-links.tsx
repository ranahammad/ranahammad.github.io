import { contact } from "@/data/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const base =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors";
const primary = `${base} border-accent bg-accent text-background hover:bg-accent/90`;
const secondary = `${base} border-border bg-surface text-foreground hover:border-accent/60`;

export function ContactLinks({ showEmailLabel = false }: { showEmailLabel?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3">
      <li>
        <a href={`mailto:${contact.email}`} className={primary}>
          <MailIcon />
          {showEmailLabel ? contact.email : "Email me"}
        </a>
      </li>
      <li>
        <a href={contact.linkedin} className={secondary} rel="me noopener" target="_blank">
          <LinkedInIcon />
          LinkedIn
        </a>
      </li>
      <li>
        <a href={contact.github} className={secondary} rel="me noopener" target="_blank">
          <GitHubIcon />
          GitHub
        </a>
      </li>
      {contact.cv ? (
        <li>
          <a href={contact.cv} className={secondary} download>
            <DownloadIcon />
            Download CV
          </a>
        </li>
      ) : null}
    </ul>
  );
}
