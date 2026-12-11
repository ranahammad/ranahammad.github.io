import Link from "next/link";
import { CaseStudyCard } from "@/components/case-study-card";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/section";
import { caseStudies } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { site } from "@/data/site";

const featuredSlugs = ["eve-learning-assistant", "blinklife", "ai-native-engineering"];
const featured = featuredSlugs
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c) => c !== undefined);

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
    >
      {children}
      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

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
        title="Featured case studies"
        intro="AI products in production, launches across every platform, and the engineering practices behind them."
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
        <MoreLink href="/work/">All case studies</MoreLink>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Two decades of building software"
        intro="From computer vision and mobile games to Nordic pension platforms and AI products."
      >
        <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
          {experience.map((p) => (
            <li key={p.company} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6">
              <div>
                <p className="font-semibold tracking-tight">{p.company}</p>
                <p className="text-sm text-muted">{p.headline ?? p.roles[0].title}</p>
              </div>
              <p className="font-mono text-sm text-muted sm:shrink-0">{p.period}</p>
            </li>
          ))}
        </ol>
        <MoreLink href="/experience/">Full experience, skills and principles</MoreLink>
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
