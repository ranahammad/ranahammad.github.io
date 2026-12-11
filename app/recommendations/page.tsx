import { Container } from "@/components/container";
import { LinkedInIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { RecommendationCard } from "@/components/recommendation-card";
import { RecommendationsArchive } from "@/components/recommendations-archive";
import { featuredRecommendations, recommendations } from "@/data/recommendations";
import { contact } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "Recommendations";
const description = `${recommendations.length} LinkedIn recommendations from managers, peers and engineers who have worked with Rana Hammad Hussain over two decades.`;

export const metadata = pageMetadata({ title, description, path: "/recommendations/", image: "/og/recommendations.png" });

export default function RecommendationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recommendations"
        title="Trusted by the people I've worked with"
        intro={`${recommendations.length} recommendations on LinkedIn, from 2006 to today: managers, peers and engineers I've led, in their own words.`}
      >
        <a
          href={contact.linkedinRecommendations}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium transition-colors hover:border-accent/60"
        >
          <LinkedInIcon />
          See them on LinkedIn
        </a>
      </PageHeader>

      <Container className="py-16 sm:py-20">
        <section aria-labelledby="featured-title">
          <h2 id="featured-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Featured
          </h2>
          <ul className="mt-8 grid items-start gap-5 md:grid-cols-2">
            {featuredRecommendations.map((rec) => (
              <li key={rec.id}>
                <RecommendationCard rec={rec} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="all-title" className="mt-20">
          <h2 id="all-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            All recommendations
          </h2>
          <p className="mt-2 max-w-2xl leading-7 text-muted">
            Newest first. Titles and companies are as each person lists them on LinkedIn today.
          </p>
          <div className="mt-8">
            <RecommendationsArchive items={recommendations} />
          </div>
        </section>
      </Container>
    </>
  );
}
