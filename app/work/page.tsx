import { CaseStudyCard } from "@/components/case-study-card";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { caseStudies } from "@/data/case-studies";
import { pageMetadata } from "@/lib/metadata";

const title = "Work";
const description =
  "Case studies from Rana Hammad Hussain: AI products in production, AI-native engineering, Microsoft Teams and Copilot, and enterprise pension and insurance platforms.";

export const metadata = pageMetadata({ title, description, path: "/work/" });

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Case studies"
        intro="AI products in production, enterprise financial platforms, and the teams and engineering practices behind them. Each one covers the context, my role, the technical decisions, the outcomes and what I learned."
      />
      <Container className="py-16 sm:py-20">
        <ul className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
