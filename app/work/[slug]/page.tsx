import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { TagList } from "@/components/tag";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

// Only the slugs listed in data/case-studies.ts exist (required for static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const path = `/work/${study.slug}/`;
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: study.title,
      description: study.summary,
      images: [{ url: `/og/${study.slug}.png`, width: 1200, height: 630, alt: study.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.summary,
      images: [`/og/${study.slug}.png`],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <header className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <Container className="relative pt-12 pb-14 sm:pt-16 sm:pb-20">
          <Link
            href="/work/"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon />
            All case studies
          </Link>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {study.company} · {study.period}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{study.summary}</p>
          <p className="mt-6 text-sm">
            <span className="text-muted">Role: </span>
            <span className="font-medium">{study.role}</span>
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {study.metrics.map((m) => (
              <div key={m.label} className="bg-surface p-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">
                    {m.value}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
          <div className="max-w-2xl space-y-14">
            {study.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-8 text-muted">
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-7">
                        <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Technology</h2>
            <div className="mt-4">
              <TagList items={study.stack} label="Technology used" />
            </div>
          </aside>
        </div>

        <nav aria-label="More case studies" className="mt-20 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Next case study</p>
          <Link
            href={`/work/${next.slug}/`}
            className="group mt-3 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight hover:text-accent"
          >
            {next.title}
            <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </Container>
    </article>
  );
}
