import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { pagesByKind } from "@/lib/pages";

const title = "Staffing Services | Stalwyn Workforce";
const description =
  "Temporary staffing, seasonal peaks, permanent recruitment and ad hoc cover for UK employers. Each service is briefed differently.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", locale: "en_GB", type: "website" },
};

export default function ServicesIndex() {
  return (
    <PageIndex
      kicker="Services"
      title="Four ways to ask for staff"
      lede="Temporary, seasonal, permanent and ad hoc cover are different requests. Choose the one that matches the dates and the duties, then send the site postcode and the headcount."
      pages={pagesByKind("service")}
    />
  );
}
