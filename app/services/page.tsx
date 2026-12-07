import type { Metadata } from "next";
import { PageIndex } from "@/components/page-index";
import { services } from "@/lib/services";

const title = "Staffing Services | Stalwyn Workforce";
const description =
  "Temporary and seasonal staffing, last-minute shift cover, and permanent operations recruitment for UK employers.";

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
      title="Three ways to ask for staff"
      lede="Temporary and seasonal cover, last-minute shifts, and permanent recruitment are different requests. Choose the one that matches the dates, then send the duties, the site postcode and the headcount."
      pages={services.map((service) => ({
        path: service.path,
        h1: service.h1,
        summary: service.summary,
      }))}
    />
  );
}
