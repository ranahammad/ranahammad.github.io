import { CaseStudyCard } from "@/components/case-study-card";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Section } from "@/components/section";
import { TagList } from "@/components/tag";
import { caseStudies } from "@/data/case-studies";
import { certifications, education, experience } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { principles, site, stats } from "@/data/site";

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
        <Container className="relative pt-20 pb-16 sm:pt-28 sm:pb-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {site.role} · {site.location}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl font-medium tracking-tight text-balance sm:text-3xl">
            <span className="text-gradient">{site.tagline}</span>
          </p>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-muted">
            {site.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <ContactLinks />
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface p-5 sm:p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {s.value}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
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
              </p>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Certification</h3>
            {certifications.map((c) => (
              <p key={c} className="mt-3 font-medium leading-7">
                {c}
              </p>
            ))}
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
