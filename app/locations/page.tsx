import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { heroes } from "@/lib/heroes";
import { locations } from "@/lib/locations";
import { pagesByKind } from "@/lib/pages";

const title = "UK Regional Hubs | Stalwyn Workforce";
const description =
  "Leeds is the only office. Six regional pages describe sites we consider across the UK. A region is not a branch or a postcode.";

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
      title="A Leeds office, and six regional hubs"
      lede="Leeds is the only office. The regional pages describe the kinds of sites we consider in each part of the United Kingdom. They are not branches, and a region is not a substitute for the site postcode."
      pages={[
        ...pagesByKind("location").map((page) => ({
          path: page.path,
          h1: page.h1,
          summary: page.summary,
        })),
        ...locations.map((region) => ({
          path: region.path,
          h1: region.h1,
          summary: region.cardSummary,
        })),
      ]}
      image={heroes.home}
    />
  );
}
