import type { Metadata } from "next";
import Link from "next/link";
import { EmployerEnquiry } from "@/components/employer-enquiry";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { heroes } from "@/lib/heroes";
import { services } from "@/lib/services";

const title = "Employers | Stalwyn Workforce";
const description =
  "Employers can ask Stalwyn Workforce for ad hoc cover, temp to perm or permanent hires. Send the duties and the site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/employers" },
  openGraph: { title, description, url: "/employers", locale: "en_GB", type: "website" },
};

export default function EmployersPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Employers"
        title="Find staff"
        summary="Tell us the duties, the site and when you need people. Ad hoc cover, temp to perm and permanent hires all start from this enquiry."
        image={heroes.permanent}
        primary={{ href: "#employers", label: "Send an enquiry" }}
        secondary={{ href: "/work-for-us", label: "Work for us" }}
      />
      <section className="wrap sectors services" aria-labelledby="employer-services-title">
        <h2 id="employer-services-title">Choose a service</h2>
        <ul className="term-list">
          {services.map((service) => (
            <li key={service.slug}>
              <h3>
                <Link href={service.path}>{service.navLabel}</Link>
              </h3>
              <p>{service.cardSummary}</p>
            </li>
          ))}
        </ul>
      </section>
      <EmployerEnquiry />
    </SiteShell>
  );
}
