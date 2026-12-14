import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { StaffingFaq } from "@/components/staffing-faq";
import { enquireCta, faqJsonLd } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { orderedServices } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

const title = "Staffing Solutions | Stalwyn Workforce";
const description =
  "Temporary staffing, permanent recruitment, ad hoc shift cover and seasonal staffing for UK employers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", locale: "en_GB", type: "website" },
};

export default function ServicesIndex() {
  const jsonLd = JSON.stringify(faqJsonLd(getSiteUrl().origin)).replace(/</g, "\\u003c");
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        kicker="Staffing solutions"
        title="Staffing solutions"
        summary="Temporary staffing, permanent recruitment, ad hoc cover and seasonal staffing are different requests. Choose the one that matches the dates, then tell us the roles and the site."
        image={heroes.home}
        primary={enquireCta.primary}
        secondary={{ href: "/sectors", label: "Industries we staff" }}
      />
      <section className="wrap sectors services" aria-labelledby="service-index-title">
        <h2 id="service-index-title">What each service is for</h2>
        <ul className="term-list">
          {orderedServices().map((service) => (
            <li key={service.slug}>
              <h3>
                <Link href={service.path}>{service.h1}</Link>
              </h3>
              <p>{service.summary}</p>
              <Link className="button" href={service.path}>
                View {service.navLabel.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <StaffingFaq />
      <CtaBand
        title="Tell us the role and the site"
        summary="The enquiry is where the duties, the postcode and the dates stay in one place."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
