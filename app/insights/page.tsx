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
      lede="Notes on briefs, applications, peaks and agency rules."
      pages={pagesByKind("insight")}
      image={heroes.office}
    />
  );
}
