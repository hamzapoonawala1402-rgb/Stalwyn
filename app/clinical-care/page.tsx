import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { clinicalCareEngland, clinicalFaqJsonLd, type ClinicalPoint } from "@/lib/clinical-care-england";
import { site } from "@/lib/content";
import { healthcareEngland } from "@/lib/healthcare-england";
import { getRegion } from "@/lib/locations";
import { getSector } from "@/lib/sectors";
import { services } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

const page = clinicalCareEngland;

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
  points: readonly ClinicalPoint[];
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

export default function ClinicalCarePage() {
  const origin = getSiteUrl().origin;
  const jsonLd = JSON.stringify(clinicalFaqJsonLd(origin)).replace(/</g, "\\u003c");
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
      <article className="article">
        <header className="wrap article-intro">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-current="page">{page.h1}</span>
          </nav>
          <p className="kicker">Clinical care</p>
          <h1>{page.h1}</h1>
          <p className="lede">{page.summary}</p>
          <p className="actions">
            <Link className="button" href="/#employers">
              Send a staffing enquiry
            </Link>
            <Link className="plain" href="/#jobseekers">
              Apply for work
            </Link>
          </p>
        </header>
        <PointSection id="roles" title="Roles supplied" points={page.roles} />
        <PointSection id="context" title="What this covers in England" points={page.context} />
        <PointSection
          id="brief"
          title="How to brief a clinical shift"
          lede="The ward and the English postcode decide the brief. A job title on its own does not."
          points={page.briefing}
        />
        <section className="wrap staffing-faq" id="clinical-faq" aria-labelledby="clinical-faq-title">
          <h2 id="clinical-faq-title">Common questions</h2>
          <ul className="term-list">
            {page.faqs.map((item) => (
              <li key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="wrap staffing-faq" aria-labelledby="related-title">
          <h2 id="related-title">Related briefs</h2>
          <ul className="term-list">
            <li>
              <h3>
                <Link href={healthcareEngland.path}>{healthcareEngland.h1}</Link>
              </h3>
              <p>Porters, domestic teams, ward hosts and medical receptionists in England. Not this clinical brief.</p>
            </li>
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
                <p>An English hospital in this region still needs its own postcode.</p>
              </li>
            ))}
            {southWest ? (
              <li>
                <h3>
                  <Link href={southWest.path}>{southWest.h1}</Link>
                </h3>
                <p>Use this regional page for a hospital in the South West of England. A hospital in Wales is not an England brief.</p>
              </li>
            ) : null}
            <li>
              <h3>
                <Link href="/locations/leeds-staffing-agency">Leeds office</Link>
              </h3>
              <p>The only office is at Limewood Approach, Leeds. This page is not a hospital network.</p>
            </li>
            <li>
              <h3>
                <Link href="/#employers">Employer enquiry</Link>
              </h3>
              <p>Choose Clinical Care, and send the duties, the English hospital postcode, the headcount and the shifts.</p>
            </li>
          </ul>
        </section>
      </article>
    </SiteShell>
  );
}
