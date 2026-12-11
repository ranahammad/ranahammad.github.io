import Link from "next/link";
import { Container } from "@/components/container";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { TagList } from "@/components/tag";
import { certifications, certificationsInProgress, education, experience } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { principles } from "@/data/site";
import { DownloadMenu } from "@/components/download-menu";
import { ArrowRightIcon } from "@/components/icons";
import { pageMetadata } from "@/lib/metadata";

const title = "Experience";
const description =
  "Two decades of building software, from computer vision and mobile games to Nordic pension platforms and AI products: career history, expertise and principles.";

export const metadata = pageMetadata({ title, description, path: "/experience/" });

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Two decades of building software"
        intro="From computer vision and mobile games to Nordic pension platforms and AI products, moving from engineer to team lead to engineering manager."
      >
        <div className="mt-8">
          <DownloadMenu className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium transition-colors hover:border-accent/60">
            Download CV
          </DownloadMenu>
        </div>
      </PageHeader>

      <Container className="py-16 sm:py-20">
        <h2 className="sr-only">Career history</h2>
        <ExperienceTimeline items={experience} />
        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Education</h2>
            {education.map((e) => (
              <p key={e.school} className="mt-3 leading-7">
                <span className="font-medium">{e.degree}</span>
                <br />
                <span className="text-muted">
                  {e.school} · {e.period}
                </span>
                <br />
                <span className="text-sm text-muted">{e.notes}</span>
              </p>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Certifications</h2>
            <ul className="mt-3 space-y-1.5">
              {certifications.map((c) => (
                <li key={c} className="leading-7">
                  {c}
                </li>
              ))}
            </ul>
            {certificationsInProgress.length > 0 ? (
              <p className="mt-3 text-sm leading-6 text-muted">
                <span className="font-medium text-foreground">In progress:</span> {certificationsInProgress.join("; ")}
              </p>
            ) : null}
            <Link
              href="/certifications/"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              All certifications and honours
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </Container>

      <Section
        id="expertise"
        eyebrow="Expertise"
        title="What I bring"
        intro="Leadership and hands-on engineering in one role, with AI built into how the team works."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {expertise.map((group) => (
            <div key={group.title} className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
              <p className="mt-2 leading-7 text-muted">{group.summary}</p>
              <div className="mt-5">
                <TagList items={group.skills} label={`${group.title} skills`} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="principles" eyebrow="How I work" title="Principles I lead by">
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title}>
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 leading-7 text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
