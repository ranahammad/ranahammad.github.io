import Link from "next/link";
import type { CaseStudy } from "@/data/case-studies";
import { ArrowRightIcon } from "./icons";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const lead = study.metrics[0];
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 sm:p-7">
      <p className="font-mono text-xs text-muted">
        {study.company} · {study.period}
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">
        <Link href={`/work/${study.slug}/`} className="after:absolute after:inset-0 after:rounded-2xl">
          {study.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-7 text-muted">{study.summary}</p>
      <div className="mt-6 flex items-end justify-between gap-4 border-t border-border pt-5">
        <p>
          <span className="block text-2xl font-semibold text-gradient">{lead.value}</span>
          <span className="text-sm text-muted">{lead.label}</span>
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium whitespace-nowrap text-accent">
          Read case study
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
