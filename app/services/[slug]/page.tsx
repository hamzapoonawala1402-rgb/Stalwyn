import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { PointSection } from "@/components/point-section";
import { SiteShell } from "@/components/site-shell";
import { enquireCta, site } from "@/lib/content";
import {
  getService,
  otherServices,
  serviceFaqJsonLd,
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
  const jsonLd = JSON.stringify(serviceFaqJsonLd(origin, service)).replace(/</g, "\\u003c");
  const others = otherServices(service);

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <span aria-current="page">{service.h1}</span>
          </nav>
        }
        kicker="Services"
        title={service.h1}
        summary={service.summary}
        image={service.image}
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
      <PointSection id="uses" title="When to use this" points={service.uses} />
      <PointSection id="steps" title="How it works" points={service.steps} />
      <PointSection id="brief" title="What to send" points={service.brief} />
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
        title={`Ask for ${service.navLabel.toLowerCase()}`}
        summary="Send the duties, the site and the dates. We match the brief to people who can do that work."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
