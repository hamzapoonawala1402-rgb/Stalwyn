import type { Metadata } from "next";
import Link from "next/link";
import { EmployerEnquiry } from "@/components/employer-enquiry";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/content";
import { enquiryDefaults } from "@/lib/enquiry-defaults";

const title = "Request Staff | Stalwyn Workforce";
const description =
  "Ask Stalwyn Workforce for temporary, seasonal, permanent or ad hoc staff. Tell us the roles, the site and the timeframe.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/request-staff" },
  openGraph: {
    title,
    description,
    url: "/request-staff",
    locale: "en_GB",
    type: "website",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title, description },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RequestStaffPage({ searchParams }: Props) {
  const defaults = enquiryDefaults(await searchParams);
  return (
    <SiteShell>
      <article className="wrap article">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">Request staff</span>
        </nav>
        <p className="kicker">Employers</p>
        <h1>Request staff</h1>
        <p className="lede">
          Staffing built around your business. Send the roles and the site, and the team handling your requirement will
          come back to you. This form does not confirm a booking.
        </p>
      </article>
      <EmployerEnquiry defaults={defaults} heading="Your enquiry" />
    </SiteShell>
  );
}
