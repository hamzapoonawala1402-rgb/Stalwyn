import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { contact, enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { orderedServices } from "@/lib/services";

const title = "About Us | Stalwyn Workforce";
const description =
  "Stalwyn Workforce is a UK staffing agency based in Leeds. Clients work directly with the small team handling their requirements.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: heroes.about.src,
        alt: heroes.about.alt,
        width: heroes.about.width,
        height: heroes.about.height,
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="About us"
        title="About us"
        summary="Stalwyn Workforce supplies temporary and seasonal staff, permanent recruits and ad hoc shift cover for UK businesses. You deal with the small team handling the work."
        image={heroes.about}
        imageNote="Illustrative photograph. It does not show a Stalwyn client."
        primary={enquireCta.primary}
        secondary={{ href: "/about/our-approach", label: "Our approach" }}
      />
      <section className="wrap staffing-faq" aria-labelledby="company-title">
        <h2 id="company-title">The company</h2>
        <p className="lede">
          The office is at {contact.streetAddress}, {contact.addressLocality}, {contact.postalCode}. That is the only
          office. We consider sites across the United Kingdom when someone suitable can reach them. Regional pages
          describe the kinds of sites in each part of the country. They are not branches.
        </p>
        <p className="actions">
          <Link className="button" href="/about/our-approach">
            Our approach
          </Link>
          <Link className="plain" href="/about/compliance">
            Compliance and quality
          </Link>
        </p>
      </section>
      <section className="wrap staffing-faq" aria-labelledby="services-about-title">
        <h2 id="services-about-title">What we staff</h2>
        <ul className="term-list">
          {orderedServices().map((service) => (
            <li key={service.slug}>
              <h3>
                <Link href={service.path}>{service.h1}</Link>
              </h3>
              <p>{service.cardSummary}</p>
            </li>
          ))}
        </ul>
        <p className="actions">
          <Link className="button" href="/sectors">
            Industries
          </Link>
          <Link className="plain" href="/locations">
            Leeds and regional hubs
          </Link>
        </p>
      </section>
      <CtaBand
        title="Work with the same team"
        summary="Request staff if you are hiring, or apply if you are looking for work."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
