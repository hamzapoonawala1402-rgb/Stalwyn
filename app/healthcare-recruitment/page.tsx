import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { contact, enquireCta, site } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import {
  healthcareEngland,
  healthcareFaqJsonLd,
  type HealthcarePoint,
} from "@/lib/healthcare-england";
import { getRegion } from "@/lib/locations";
import { getSector } from "@/lib/sectors";
import { services } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

const page = healthcareEngland;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: page.path },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: page.path,
    locale: "en_GB",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.metaDescription,
  },
};

function PointSection({
  id,
  title,
  lede,
  points,
}: {
  id: string;
  title: string;
  lede?: string;
  points: readonly HealthcarePoint[];
}) {
  const headingId = `${id}-title`;
  return (
    <section className="wrap staffing-faq" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
      <ul className="term-list">
        {points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HealthcareRecruitmentPage() {
  const origin = getSiteUrl().origin;
  const jsonLd = JSON.stringify(healthcareFaqJsonLd(origin)).replace(/</g, "\\u003c");
  const sector = getSector("non-clinical-healthcare");
  const regions = page.englandRegionSlugs.map((slug) => {
    const region = getRegion(slug);
    if (!region) throw new Error(`Missing England region ${slug}`);
    return region;
  });
  const southWest = getRegion("wales-south-west");

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/sectors">Industries</Link>
            <span aria-current="page">{page.h1}</span>
          </nav>
        }
        kicker="Healthcare"
        title={page.h1}
        summary={page.summary}
        image={heroes.healthcare}
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
      <article className="article">
        <PointSection id="context" title="What this covers in England" points={page.context} />
        <PointSection
          id="brief"
          title="How to brief an English hospital"
          lede="The country tells us the page. The hospital postcode tells us the shift."
          points={page.briefing}
        />
        <section className="wrap staffing-faq" id="healthcare-faq" aria-labelledby="healthcare-faq-title">
          <h2 id="healthcare-faq-title">Common questions</h2>
          <ul className="term-list">
            {page.faqs.map((item) => (
              <li key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="wrap staffing-faq" aria-labelledby="roles-title">
          <h2 id="roles-title">Roles and where they are briefed</h2>
          <p className="lede">
            The duties and the checks for these posts are on the UK healthcare page. This page limits them to England.
          </p>
          <ul className="term-list">
            {sector ? (
              <li>
                <h3>
                  <Link href={sector.path}>{sector.h1}</Link>
                </h3>
                <p>{sector.cardSummary}</p>
              </li>
            ) : null}
            {services.map((service) => (
              <li key={service.slug}>
                <h3>
                  <Link href={service.path}>{service.h1}</Link>
                </h3>
                <p>{service.cardSummary}</p>
              </li>
            ))}
            {regions.map((region) => (
              <li key={region.slug}>
                <h3>
                  <Link href={region.path}>{region.h1}</Link>
                </h3>
                <p>English hospitals in this region. The hospital postcode is still required.</p>
              </li>
            ))}
            {southWest ? (
              <li>
                <h3>
                  <Link href={southWest.path}>{southWest.h1}</Link>
                </h3>
                <p>
                  Use this regional page for a hospital in the South West of England. A hospital in Wales is not an England brief.
                </p>
              </li>
            ) : null}
            <li>
              <h3>
                <Link href="/locations/leeds-staffing-agency">Leeds office</Link>
              </h3>
              <p>The only office is at {contact.addressLine}. This page is not an English branch network.</p>
            </li>
            <li>
              <h3>
                <Link href="/request-staff?industry=clinical-healthcare&source=/healthcare-recruitment">Request staff</Link>
              </h3>
              <p>Send the duties, the English hospital postcode, the headcount and the shift pattern.</p>
            </li>
          </ul>
        </section>
      </article>
      <CtaBand
        title="Brief a healthcare role"
        summary="Send the duties, the hospital postcode and the shifts. Say whether the work is clinical or non-clinical."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
