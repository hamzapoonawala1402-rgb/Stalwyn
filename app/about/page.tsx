import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { PointSection } from "@/components/point-section";
import { SiteShell } from "@/components/site-shell";
import { contact, enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { services } from "@/lib/services";

const title = "About Us | Stalwyn Workforce";
const description =
  "Stalwyn Workforce is a UK staffing agency based in Leeds. Ad hoc cover, temp to perm and permanent hires, with one team on the brief.";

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
    images: [{ url: heroes.about.src, alt: heroes.about.alt, width: heroes.about.width, height: heroes.about.height }],
  },
};

const approach = [
  {
    title: "One team on the account",
    detail:
      "You deal with the same small team from the first brief to the next one. We do not pass you between a different desk for each service.",
  },
  {
    title: "The brief comes first",
    detail:
      "We agree the duties, the site, the shifts and the headcount before we propose people. A job title on its own is not enough to match.",
  },
  {
    title: "Plans change",
    detail:
      "If the site, the volume or the start date moves, tell the same team. The original brief is the baseline we change, not a form that gets lost.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="About"
        title="About us"
        summary="Stalwyn Workforce is a UK staffing agency based in Leeds. We fill ad hoc shifts, temp-to-perm assignments and permanent roles for employers, and we take applications from people looking for that work."
        image={heroes.about}
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/services", label: "Our services" }}
      />
      <PointSection id="approach" title="How we work" points={approach} />
      <section className="wrap staffing-faq" aria-labelledby="services-about-title">
        <h2 id="services-about-title">What we staff</h2>
        <ul className="term-list">
          {services.map((service) => (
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
            Industries and sectors
          </Link>
        </p>
      </section>
      <section className="wrap staffing-faq" aria-labelledby="where-title">
        <h2 id="where-title">Where we work</h2>
        <p className="lede">
          The office is at {contact.streetAddress}, {contact.addressLocality}, {contact.postalCode}. We consider sites across the United Kingdom. Send the town or postcode with the enquiry so we can see who can reach that location. The Leeds address is the office, not a limit on where people can work.
        </p>
        <p className="actions">
          <Link className="button" href="/locations">
            Leeds and regional hubs
          </Link>
          <Link className="plain" href="/contact">
            Phone and email
          </Link>
        </p>
      </section>
      <CtaBand
        title="Work with the same team"
        summary="Send the role if you need staff, or apply if you are looking for work."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
