import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import {
  developmentAreas,
  visibleCredentialGroups as credentialGroups,
  type Credential,
  type CredentialImage,
} from "@/data/certifications";
import { pageMetadata } from "@/lib/metadata";

const title = "Certifications";
const description =
  "Certifications, leadership development, technical training and awards for Rana Hammad Hussain, plus credentials in progress and ongoing AI engineering practice.";

export const metadata = pageMetadata({ title, description, path: "/certifications/", image: "/og/certifications.png" });

function CredentialImageView({ image }: { image: CredentialImage }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimised
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      className="h-auto w-full rounded-lg border border-border"
    />
  );
}

function CredentialCard({ item }: { item: Credential }) {
  return (
    <li className="flex flex-col rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.15em]">
        <span className="text-accent">{item.kind}</span>
        {item.date ? <span className="text-muted">{item.date}</span> : null}
        {item.status ? (
          <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] tracking-[0.1em] text-amber-300">
            {item.status}
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-balance">{item.title}</h3>
      <p className="mt-1 text-muted">{item.issuer}</p>
      {item.description ? <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p> : null}
      {item.images?.length ? (
        <div className="mt-5 grid grid-cols-2 gap-3">
          {item.images.map((image, i) => (
            <figure key={image.src} className={i === 0 ? "col-span-2" : undefined}>
              {image.zoom ? (
                <a
                  href={image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg transition-opacity hover:opacity-90"
                >
                  <CredentialImageView image={image} />
                  <span className="sr-only"> (open full size in a new tab)</span>
                </a>
              ) : (
                <CredentialImageView image={image} />
              )}
              {image.caption ? <figcaption className="mt-2 text-xs text-muted">{image.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      ) : null}
      {item.verifyUrl ? (
        <a
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center pt-4 text-sm font-medium text-accent hover:underline"
        >
          Verify credential<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </li>
  );
}

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Learning, credentials and honours"
        intro="Completed credentials first, then what I'm working towards. Most of what I know comes from the work itself; this page is the formal record."
      >
        <nav aria-label="Categories" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {credentialGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-sm transition-colors hover:border-accent/60"
                >
                  {g.title}
                  <span className="ml-2 font-mono text-xs text-muted">{g.items.length}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#practice"
                className="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-sm transition-colors hover:border-accent/60"
              >
                Practical development
              </a>
            </li>
          </ul>
        </nav>
      </PageHeader>

      <Container className="space-y-16 py-16 sm:space-y-20 sm:py-20">
        {credentialGroups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
            <h2 id={`${g.id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {g.title}
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted">{g.summary}</p>
            <ul className="mt-8 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
              {g.items.map((item) => (
                <CredentialCard key={item.title} item={item} />
              ))}
            </ul>
          </section>
        ))}

        <section id="practice" aria-labelledby="practice-title" className="scroll-mt-24">
          <h2 id="practice-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Practical professional development
          </h2>
          <p className="mt-2 max-w-2xl leading-7 text-muted">
            Ongoing, hands-on practice rather than courses: what I&apos;m deepening through day-to-day engineering work.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {developmentAreas.map((area) => (
              <li key={area.title} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-lg font-semibold tracking-tight">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{area.body}</p>
                {area.evidence ? (
                  <Link
                    href={area.evidence.href}
                    className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline"
                  >
                    See: {area.evidence.label}
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
