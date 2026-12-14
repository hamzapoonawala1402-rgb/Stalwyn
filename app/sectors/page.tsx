import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { HealthcareEngland } from "@/components/healthcare-england";
import { PageHero } from "@/components/page-hero";
import { RoleGallery } from "@/components/role-gallery";
import { SiteShell } from "@/components/site-shell";
import { enquireCta, industries } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { industryHref } from "@/lib/pages";
import { sectors } from "@/lib/sectors";

const title = "Industries and Sectors | Stalwyn Workforce";
const description =
  "Industries and sectors Stalwyn Workforce staffs across the UK, from warehousing and driving to venues, cleaning and healthcare.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sectors" },
  openGraph: { title, description, url: "/sectors", locale: "en_GB", type: "website" },
};

export default function IndustriesPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Industries"
        title="Industries and sectors"
        summary="We staff warehouses, transport, venues, offices, cleaning and healthcare across the United Kingdom. The industry tells us the kind of site. The brief tells us the duties."
        image={heroes.industries}
        primary={enquireCta.primary}
        secondary={{ href: "/services", label: "View services" }}
      />
      <section className="wrap sectors industries" aria-labelledby="industries-title">
        <h2 id="industries-title">Industries we service</h2>
        <p className="lede">
          Choose the area closest to the work. If a sector page exists, it sets out the roles and the checks in more detail.
        </p>
        <ul className="term-list">
          {industries.map((industry) => {
            const href = industryHref(industry.title);
            return (
              <li key={industry.title}>
                <h3>{href ? <Link href={href}>{industry.title}</Link> : industry.title}</h3>
                <p>{industry.detail}</p>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="wrap sectors" aria-labelledby="sector-index-title">
        <h2 id="sector-index-title">Sectors</h2>
        <p className="lede">
          These pages go further into the work we supply most often: the roles a brief can name, and what we ask for before anyone is proposed.
        </p>
        <ul className="term-list">
          {sectors.map((sector) => (
            <li key={sector.slug}>
              <h3>
                <Link href={sector.path}>{sector.navLabel}</Link>
              </h3>
              <p>{sector.cardSummary}</p>
              <Link className="button" href={sector.path}>
                View sector
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <HealthcareEngland />
      <RoleGallery />
      <CtaBand
        title="Tell us the site and the duties"
        summary="Name the industry on the enquiry, then describe the tasks, the postcode and the shifts."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
