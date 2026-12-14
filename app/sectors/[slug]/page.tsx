import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta, site } from "@/lib/content";
import { requestStaffHref } from "@/lib/enquiry-defaults";
import { sectorHero } from "@/lib/heroes";
import {
  getSector,
  relatedSectors,
  sectorPageJsonLd,
  sectors,
  type Sector,
  type SectorPoint,
} from "@/lib/sectors";
import { getSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return sectorMetadata(sector);
}

function sectorMetadata(sector: Sector): Metadata {
  const image = sector.image
    ? [
        {
          url: sector.image.src,
          alt: sector.image.alt,
          width: sector.image.width,
          height: sector.image.height,
        },
      ]
    : undefined;

  return {
    title: sector.metaTitle,
    description: sector.metaDescription,
    alternates: { canonical: sector.path },
    openGraph: {
      title: sector.metaTitle,
      description: sector.metaDescription,
      url: sector.path,
      locale: "en_GB",
      type: "website",
      siteName: site.name,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title: sector.metaTitle,
      description: sector.metaDescription,
      images: image?.map((item) => item.url),
    },
  };
}

function PointSection({
  id,
  title,
  points,
}: {
  id: string;
  title: string;
  points: readonly SectorPoint[];
}) {
  const headingId = `${id}-title`;
  return (
    <section className="wrap staffing-faq" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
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

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const origin = getSiteUrl().origin;
  const jsonLd = JSON.stringify(sectorPageJsonLd(origin, sector)).replace(/</g, "\\u003c");
  const related = relatedSectors(sector);
  const request = {
    href: requestStaffHref({ industry: sector.slug, source: sector.path }),
    label: "Request staff",
  };

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/sectors">Industries</Link>
            <span aria-current="page">{sector.h1}</span>
          </nav>
        }
        kicker="Industries"
        title={sector.h1}
        summary={sector.summary}
        image={sectorHero(sector.slug)}
        imageNote="Illustrative photograph of this kind of workplace. It does not show a Stalwyn client."
        primary={request}
        secondary={enquireCta.secondary}
      />
      <article className="article">
        <PointSection id="solutions" title="Staffing challenges and how they are covered" points={sector.solutions} />
        <PointSection id="roles" title="Typical roles supplied" points={sector.roles} />
        <PointSection id="checks" title="Vetting and compliance checks" points={sector.checks} />
        <section className="wrap staffing-faq" id="sector-faq" aria-labelledby="sector-faq-title">
          <h2 id="sector-faq-title">Common questions</h2>
          <ul className="term-list">
            {sector.faqs.map((item) => (
              <li key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>
        {sector.further ? (
          <section className="wrap staffing-faq" aria-labelledby="further-title">
            <h2 id="further-title">Healthcare recruitment in England</h2>
            <ul className="term-list">
              <li>
                <h3>
                  <Link href={sector.further.href}>{sector.further.title}</Link>
                </h3>
                <p>{sector.further.detail}</p>
              </li>
            </ul>
          </section>
        ) : null}
        <section className="wrap staffing-faq" aria-labelledby="related-title">
          <h2 id="related-title">Related sectors</h2>
          <p className="lede">{sector.relatedNote}</p>
          <ul className="term-list">
            {related.map((item) => (
              <li key={item.slug}>
                <h3>
                  <Link href={item.path}>{item.h1}</Link>
                </h3>
                <p>{item.cardSummary}</p>
              </li>
            ))}
            <li>
              <h3>
                <Link href={request.href}>Request staff</Link>
              </h3>
              <p>Send the duties, the site postcode, the headcount and the shift pattern.</p>
            </li>
          </ul>
        </section>
      </article>
      <CtaBand
        title={`Request ${sector.navLabel.toLowerCase()} staff`}
        summary="Send the roles, the site postcode and the shifts. We use that to see who can do the work."
        primary={request}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
