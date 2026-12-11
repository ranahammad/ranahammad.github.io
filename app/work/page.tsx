import { CaseStudyCard } from "@/components/case-study-card";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { caseStudies } from "@/data/case-studies";
import { pageMetadata } from "@/lib/metadata";

const title = "Work";
const description =
  "Case studies from Rana Hammad Hussain's recent work: AI products in production, launches across every platform, and the engineering practices behind them.";

export const metadata = pageMetadata({ title, description, path: "/work/" });

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Case studies"
        intro="AI products in production, launches across every platform, and the engineering practices behind them."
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
