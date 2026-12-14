import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { PointSection } from "@/components/point-section";
import { SiteShell } from "@/components/site-shell";
import { enquireCta, site } from "@/lib/content";
import { requestStaffHref } from "@/lib/enquiry-defaults";
import { getSector } from "@/lib/sectors";
import {
  getService,
  orderedServices,
  otherServices,
  servicePageJsonLd,
  services,
  type StaffingService,
} from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return serviceMetadata(service);
}

function serviceMetadata(service: StaffingService): Metadata {
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: service.path },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: service.path,
      locale: "en_GB",
      type: "website",
      siteName: site.name,
      images: [
        {
          url: service.image.src,
          alt: service.image.alt,
          width: service.image.width,
          height: service.image.height,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image.src],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const origin = getSiteUrl().origin;
  const jsonLd = JSON.stringify(servicePageJsonLd(origin, service)).replace(/</g, "\\u003c");
  const others = orderedServices().filter((item) => otherServices(service).some((other) => other.slug === item.slug));
  const request = {
    href: requestStaffHref({ service: service.slug, source: service.path }),
    label: "Request staff",
  };
  const relatedIndustries = service.sectors.map((slug) => {
    const sector = getSector(slug);
    if (!sector) throw new Error(`Unknown sector ${slug} on ${service.slug}`);
    return sector;
  });

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/services">Staffing solutions</Link>
            <span aria-current="page">{service.h1}</span>
          </nav>
        }
        kicker="Staffing solutions"
        title={service.h1}
        summary={service.summary}
        image={service.image}
        imageNote="Illustrative photograph of this kind of work. It does not show a Stalwyn client."
        primary={request}
        secondary={enquireCta.secondary}
      />
      <PointSection id="uses" title="Employer requirements and challenges" points={service.uses} />
      <PointSection id="steps" title="How Stalwyn adapts" points={service.steps} />
      <PointSection id="brief" title="What to include in the brief" points={service.brief} />
      <section className="wrap staffing-faq" aria-labelledby="service-industries-title">
        <h2 id="service-industries-title">Industries this covers</h2>
        <p className="lede">The same service is briefed differently in each industry. The duties still come from your site.</p>
        <ul className="term-list">
          {relatedIndustries.map((sector) => (
            <li key={sector.slug}>
              <h3>
                <Link href={sector.path}>{sector.navLabel}</Link>
              </h3>
              <p>{sector.cardSummary}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap staffing-faq" id="service-faq" aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">Common questions</h2>
        <ul className="term-list">
          {service.faqs.map((item) => (
            <li key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap staffing-faq" aria-labelledby="other-services-title">
        <h2 id="other-services-title">Other services</h2>
        <ul className="term-list">
          {others.map((item) => (
            <li key={item.slug}>
              <h3>
                <Link href={item.path}>{item.h1}</Link>
              </h3>
              <p>{item.cardSummary}</p>
              <Link className="button" href={item.path}>
                View {item.navLabel.toLowerCase()}
              </Link>
            </li>
          ))}
          <li>
            <h3>
              <Link href="/sectors">Industries and sectors</Link>
            </h3>
            <p>See the kinds of sites and roles these services cover.</p>
            <Link className="button" href="/sectors">
              View industries
            </Link>
          </li>
        </ul>
      </section>
      <CtaBand
        title={`Request ${service.formLabel.toLowerCase()}`}
        summary="Send the roles, the site and the timeframe. We agree the level of support with you."
        primary={request}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
