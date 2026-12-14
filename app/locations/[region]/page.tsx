import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta, site } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import {
  getRegion,
  locations,
  otherRegions,
  type Region,
  type RegionPoint,
} from "@/lib/locations";
import { sectors } from "@/lib/sectors";

type Props = { params: Promise<{ region: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((region) => ({ region: region.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};
  return regionMetadata(region);
}

function regionMetadata(region: Region): Metadata {
  return {
    title: region.metaTitle,
    description: region.metaDescription,
    alternates: { canonical: region.path },
    openGraph: {
      title: region.metaTitle,
      description: region.metaDescription,
      url: region.path,
      locale: "en_GB",
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: region.metaTitle,
      description: region.metaDescription,
    },
  };
}

function PointSection({
  id,
  title,
  lede,
  points,
}: {
  id: string;
  title: string;
  lede?: string;
  points: readonly RegionPoint[];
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

export default async function RegionPage({ params }: Props) {
  const { region: slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const others = otherRegions(region);

  return (
    <SiteShell>
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/locations">Locations</Link>
            <span aria-current="page">{region.navLabel}</span>
          </nav>
        }
        kicker="Locations"
        title={region.h1}
        summary={region.summary}
        image={heroes.home}
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
      <article className="article">
        <PointSection id="context" title="What this region covers" points={region.context} />
        <PointSection
          id="brief"
          title="How to brief a site here"
          lede="The region tells you the kind of work. The postcode tells us where people have to be."
          points={region.briefing}
        />
        <section className="wrap staffing-faq" aria-labelledby="sectors-title">
          <h2 id="sectors-title">Sectors we staff in this region</h2>
          <p className="lede">
            Every sector can be briefed here. The duties, the checks and the postcode still come from the site.
          </p>
          <ul className="term-list">
            {sectors.map((sector) => (
              <li key={sector.slug}>
                <h3>
                  <Link href={sector.path}>{sector.h1}</Link>
                </h3>
                <p>{sector.cardSummary}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="wrap staffing-faq" aria-labelledby="other-regions-title">
          <h2 id="other-regions-title">Other regions</h2>
          <ul className="term-list">
            {others.map((item) => (
              <li key={item.slug}>
                <h3>
                  <Link href={item.path}>{item.h1}</Link>
                </h3>
                <p>{item.cardSummary}</p>
              </li>
            ))}
            <li>
              <h3>
                <Link href="/locations/leeds-staffing-agency">Leeds office</Link>
              </h3>
              <p>The only office is at Limewood Approach, Leeds. Regional pages are not branches.</p>
            </li>
            <li>
              <h3>
                <Link href="/contact#employers">Employer enquiry</Link>
              </h3>
              <p>Send the duties, the site postcode, the headcount and the shift pattern.</p>
            </li>
          </ul>
        </section>
      </article>
      <CtaBand
        title="Brief a site in this region"
        summary="The region is not a branch. Send the site postcode with the duties and the shifts."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
