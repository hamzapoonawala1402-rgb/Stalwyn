import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { heroes } from "@/lib/heroes";
import { pagesByKind } from "@/lib/pages";

const title = "Hiring and Jobseeker Guides | Stalwyn Workforce";
const description =
  "Guides for UK employers and candidates on briefs, seasonal peaks, applications and agency worker regulations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/insights" },
  openGraph: { title, description, url: "/insights", locale: "en_GB", type: "website" },
};

export default function InsightsIndex() {
  return (
    <PageIndex
      kicker="Insights"
      title="Insights for employers and candidates"
      lede="These notes answer questions the forms already raise: which service to choose, what a brief must contain, how to apply, how to plan a peak, and what the agency worker rules say in outline."
      pages={pagesByKind("insight")}
      image={heroes.office}
    />
  );
}
