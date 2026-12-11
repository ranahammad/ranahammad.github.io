import { formatRecommendationDate, type Recommendation } from "@/data/recommendations";
import { LinkedInIcon } from "./icons";

export function RecommendationCard({ rec, size = "md" }: { rec: Recommendation; size?: "md" | "lg" }) {
  const role = [rec.designation, rec.company].filter(Boolean).join(", ");
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
      <span aria-hidden="true" className="font-mono text-3xl leading-none text-accent">
        &ldquo;
      </span>
      <blockquote
        className={`mt-2 flex-1 leading-7 text-foreground/90 ${size === "lg" ? "text-lg leading-8" : ""}`}
      >
        <p>{rec.text}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-start justify-between gap-4 border-t border-border pt-5">
        <div>
          <p className="font-semibold tracking-tight">{rec.name}</p>
          {role ? <p className="mt-0.5 text-sm text-muted">{role}</p> : null}
          <p className="mt-1 font-mono text-xs text-muted">
            {rec.relationship ? `${rec.relationship} · ` : ""}
            <time dateTime={rec.date}>{formatRecommendationDate(rec.date)}</time>
          </p>
        </div>
        {rec.linkedinUrl ? (
          <a
            href={rec.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${rec.name} on LinkedIn`}
            className="grid size-11 shrink-0 place-items-center rounded-md text-muted hover:text-foreground"
          >
            <LinkedInIcon />
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
