import Link from "next/link";
import { Container } from "@/components/container";
import { ArrowRightIcon, GitHubIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { TagList } from "@/components/tag";
import { getCaseStudy } from "@/data/case-studies";
import { publishedProjects as projects } from "@/data/projects";
import { principles } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "AI Engineering";
const description =
  "How Rana Hammad Hussain makes engineering teams AI-native: agentic workflows, purpose-built agents, automated quality gates and the leadership approach behind them.";

export const metadata = pageMetadata({ title, description, path: "/ai-engineering/", image: "/og/ai-engineering.png" });

const aiPrinciples = principles.filter((p) => ["AI-native by default", "Evidence over opinion", "Lead from the code"].includes(p.title));

export default function AiEngineeringPage() {
  const study = getCaseStudy("ai-native-engineering");
  return (
    <>
      <PageHeader
        eyebrow="AI Engineering"
        title="Building the future of engineering"
        intro="I help engineering teams become AI-native: agents take the repetitive work, quality gates keep the bar high, and engineers spend their time on design, review and judgement. I do this work myself, not just sponsor it."
      />

      {study ? (
        <Container className="py-16 sm:py-20">
          <section aria-labelledby="practice-title">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">In production</p>
            <h2 id="practice-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {study.title}
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">{study.summary}</p>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
              {study.metrics.map((m) => (
                <div key={m.label} className="bg-surface p-5">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold tracking-tight text-gradient">{m.value}</span>
                    <span className="mt-2 block text-sm leading-6 text-muted">{m.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 max-w-3xl space-y-3">
              {study.decisions.map((d) => (
                <li key={d} className="flex gap-3 leading-7">
                  <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/work/${study.slug}/`}
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
            >
              Read the full case study
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </section>
        </Container>
      ) : null}

      {projects.length > 0 ? (
      <section aria-labelledby="projects-title" className="border-t border-border py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Open source and experiments</p>
          <h2 id="projects-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Practising what I teach
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
            Outside my day job I build with the same tools and guardrails I bring to teams.
          </p>
          <ul className="mt-10 grid gap-5 lg:grid-cols-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                    {p.status ? (
                      <span className="rounded-full border border-border px-2 py-0.5 font-mono text-xs text-muted">
                        {p.status}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 font-medium text-foreground/90">{p.tagline}</p>
                  <p className="mt-3 leading-7 text-muted">{p.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-6">
                        <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex-1">
                    <TagList items={p.stack} label={`${p.name} technology`} />
                  </div>
                  {p.published ? (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-border bg-surface-2 px-4 text-sm font-medium transition-colors hover:border-accent/60"
                    >
                      <GitHubIcon />
                      View on GitHub
                    </a>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      ) : null}

      <section aria-labelledby="approach-title" className="border-t border-border py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Approach</p>
          <h2 id="approach-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            How I lead the change
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {aiPrinciples.map((p, i) => (
              <li key={p.title}>
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-7 text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
