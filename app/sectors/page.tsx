import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { sectors } from "@/lib/sectors";

const title = "Sectors We Staff | Stalwyn Workforce";
const description =
  "UK-wide staffing for 3PL and warehousing, HGV driving, construction labour, event venues, stadiums and non-clinical healthcare.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sectors" },
  openGraph: { title, description, url: "/sectors", locale: "en_GB", type: "website" },
};

export default function SectorsIndex() {
  return (
    <PageIndex
      kicker="Sectors"
      title="Sectors we staff"
      lede="Each sector page sets out the work Stalwyn supplies, the roles a brief can name, and the checks made before anyone is proposed. Hotel and restaurant staffing is not supplied. Clinical care for hospitals in England is a separate page."
      pages={sectors.map((sector) => ({
        path: sector.path,
        h1: sector.h1,
        summary: sector.summary,
      }))}
    />
  );
}
