import { CaseStudyCard } from "@/components/case-study-card";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Section } from "@/components/section";
import { TagList } from "@/components/tag";
import { caseStudies } from "@/data/case-studies";
import { certifications, education, experience } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { principles, site } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <Container className="relative grid items-center gap-10 pt-16 pb-20 sm:pt-24 sm:pb-28 md:grid-cols-[1fr_auto]">
          <div className="md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is */}
            <img
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              width={480}
              height={480}
              className="size-28 rounded-2xl border border-border object-cover shadow-2xl shadow-accent/10 sm:size-36 md:size-60"
            />
          </div>
          <div className="md:order-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {site.role} · {site.location}
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {site.name}
            </h1>
            <p className="mt-5 max-w-2xl text-2xl font-medium tracking-tight text-balance sm:text-3xl">
              <span className="text-gradient">
                {site.tagline.split("AI-native").flatMap((part, i) =>
                  i === 0 ? [part] : [<span key={i} className="whitespace-nowrap">AI-native</span>, part],
                )}
              </span>
            </p>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-muted">
              {site.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10">
              <ContactLinks />
            </div>
          </div>
        </Container>
      </section>

      <Section
        id="work"
        eyebrow="Selected work"
        title="Case studies"
        intro="Recent work at Mindvalley: AI products in production, launches across every platform, and the engineering practices behind them."
      >
        <ul className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Two decades of building software"
        intro="From computer vision and mobile games to Nordic pension platforms and AI products, moving from engineer to team lead to engineering manager."
      >
        <ExperienceTimeline items={experience} />
        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Education</h3>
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
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Certifications</h3>
            <ul className="mt-3 space-y-1.5">
              {certifications.map((c) => (
                <li key={c} className="leading-7">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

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

      <Section
        id="contact"
        eyebrow="Contact"
        title="Let's talk"
        intro="Whether it's engineering leadership, AI-native teams or something you're building, I'd be glad to hear from you."
      >
        <ContactLinks showEmailLabel />
      </Section>
    </>
  );
}
