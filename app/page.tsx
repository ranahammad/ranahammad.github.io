import Link from "next/link";
import { CaseStudyCard } from "@/components/case-study-card";
import { ContactLinks } from "@/components/contact-links";
import { DownloadMenu } from "@/components/download-menu";
import { ShareMenu } from "@/components/share-menu";
import { Portrait } from "@/components/portrait";
import { Container } from "@/components/container";
import { ArrowRightIcon, LinkedInIcon } from "@/components/icons";
import { RecommendationCard } from "@/components/recommendation-card";
import { Section } from "@/components/section";
import { caseStudies, featuredSlugs, getCaseStudy } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { publishedProjects as projects } from "@/data/projects";
import { recommendations } from "@/data/recommendations";
import { contact, keyMetrics, site } from "@/data/site";

const featured = featuredSlugs.map((slug) => getCaseStudy(slug)).filter((c) => c !== undefined);
/** Recommendations shown on the home page, in this order. */
const homeRecommendationIds = ["irfan-suleman-chohdry-2026", "maail-rasheed-2026"];
const homeRecommendations = homeRecommendationIds
  .map((id) => recommendations.find((r) => r.id === id))
  .filter((r) => r !== undefined);

/** Keep hyphenated terms such as "AI-powered" on one line. */
function noBreak(text: string) {
  return text.split(/(AI-[a-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

const button =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors";
const primary = `${button} border-accent bg-accent text-background hover:bg-accent/90`;
const secondary = `${button} border-border bg-surface text-foreground hover:border-accent/60`;

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
    >
      {children}
      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function Home() {
  const aiStudy = getCaseStudy("ai-native-engineering");
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <Container className="relative pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div className="md:order-2">
              <Portrait className="size-28 rounded-2xl border border-border object-cover shadow-2xl shadow-accent/10 sm:size-36 md:size-60" />
            </div>
            <div className="md:order-1">
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-200">
                <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                <span className="whitespace-nowrap">{site.availability.label}</span>
                <span className="whitespace-nowrap text-emerald-200/70">
                  <span className="hidden sm:inline">· </span>
                  {site.location}
                </span>
              </p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                {site.name}
              </h1>
              <p className="mt-3 flex flex-col gap-1 font-mono text-xs uppercase tracking-[0.14em] text-accent sm:flex-row sm:flex-wrap sm:gap-x-3">
                {site.positioning.map((item, i) => (
                  <span key={item} className="whitespace-nowrap">
                    {i > 0 ? <span aria-hidden="true" className="mr-3 hidden text-muted sm:inline">·</span> : null}
                    {item}
                  </span>
                ))}
              </p>
              <p className="mt-6 max-w-2xl text-2xl font-medium tracking-tight text-balance sm:text-3xl">
                <span className="text-gradient">{noBreak(site.headline)}</span>
              </p>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-muted">
                {site.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-10 flex flex-wrap gap-3">
                <li>
                  <Link href="/work/" className={primary}>
                    View my work
                    <ArrowRightIcon />
                  </Link>
                </li>
                <li>
                  <DownloadMenu className={secondary}>Download CV</DownloadMenu>
                </li>
                <li>
                  <ShareMenu label="Share this page" className={`${secondary} !px-3.5`}>
                    {null}
                  </ShareMenu>
                </li>
                <li>
                  <a href="#contact" className={secondary}>
                    Contact me
                  </a>
                </li>
                <li>
                  <a href={contact.linkedin} target="_blank" rel="me noopener" className={secondary}>
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {keyMetrics.map((m) => (
              <div key={m.label} className="bg-surface/90 p-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">{m.value}</span>
                  <span className="mt-1.5 block text-sm leading-6 text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section
        id="work"
        eyebrow="Selected work"
        title="Featured case studies"
        intro="AI products in production, enterprise platforms, and the teams and practices behind them."
      >
        <ul className="grid gap-5 md:grid-cols-2">
          {featured.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
        <MoreLink href="/work/">{`All ${caseStudies.length} case studies`}</MoreLink>
      </Section>

      <Section
        id="ai-engineering"
        eyebrow="AI Engineering"
        title="Building the future of engineering"
        intro="I move teams to AI-native ways of working: agents take the repetitive work, quality gates keep the bar high, and engineers focus on design and judgement."
      >
        <div className={`grid gap-5 ${projects.length > 0 ? "md:grid-cols-2" : ""}`}>
          {aiStudy ? (
            <Link
              href={`/work/${aiStudy.slug}/`}
              className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 sm:p-7"
            >
              <p className="font-mono text-xs text-muted">Case study · {aiStudy.company}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{aiStudy.title}</h3>
              <p className="mt-3 leading-7 text-muted">{aiStudy.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Read case study
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ) : null}
          {projects.length > 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <p className="font-mono text-xs text-muted">Open source and experiments</p>
            <ul className="mt-3 space-y-5">
              {projects.map((p) => (
                <li key={p.slug}>
                  <h3 className="font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 leading-7 text-muted">{p.tagline}</p>
                </li>
              ))}
            </ul>
          </div>
          ) : null}
        </div>
        <MoreLink href="/ai-engineering/">How I approach AI engineering</MoreLink>
      </Section>

      <Section
        id="recommendations"
        eyebrow="Recommendations"
        title="Trusted by the people I've worked with"
        intro={`${recommendations.length} recommendations on LinkedIn, from managers, peers and engineers I've led.`}
      >
        <ul className="grid items-start gap-5 md:grid-cols-2">
          {homeRecommendations.map((rec) => (
            <li key={rec.id}>
              <RecommendationCard rec={rec} />
            </li>
          ))}
        </ul>
        <MoreLink href="/recommendations/">Read all recommendations</MoreLink>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Two decades of building software"
        intro="From computer vision and mobile games to Nordic pension platforms and AI products."
      >
        <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
          {experience.map((p) => (
            <li
              key={p.company}
              className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6"
            >
              <div>
                <p className="font-semibold tracking-tight">
                  {p.company}
                  {p.via ? <span className="ml-2 text-sm font-normal text-muted">via {p.via}</span> : null}
                </p>
                <p className="text-sm text-muted">{p.headline ?? p.roles[0].title}</p>
              </div>
              <p className="font-mono text-sm text-muted sm:shrink-0">{p.period}</p>
            </li>
          ))}
        </ol>
        <MoreLink href="/experience/">Full experience, skills and principles</MoreLink>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's talk" intro={site.availability.detail}>
        <ContactLinks showEmailLabel />
      </Section>
    </>
  );
}
