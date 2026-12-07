import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { pagesByKind } from "@/lib/pages";

const title = "Leeds Base and UK Sites | Stalwyn Workforce";
const description =
  "Stalwyn Workforce is based in Leeds. Other UK sites are covered when the brief includes a postcode and people can reach it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/locations" },
  openGraph: { title, description, url: "/locations", locale: "en_GB", type: "website" },
};

export default function LocationsIndex() {
  return (
    <PageIndex
      kicker="Locations"
      title="A Leeds base, and sites across the UK"
      lede="We publish a location page only for a place where the business is actually based. That is Leeds. We do not keep city pages for London, Manchester or anywhere else we have no office. Employers outside Leeds still enquire with the site postcode."
      pages={pagesByKind("location")}
    />
  );
}
