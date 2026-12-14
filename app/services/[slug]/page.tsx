import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/content";
import { sectors } from "@/lib/sectors";
import {
  getService,
  otherServices,
  serviceFaqJsonLd,
  services,
  type ServicePoint,
  type StaffingService,
} from "@/lib/services";
import { photos } from "@/lib/imagery";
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
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

function PointSection({
  id,
  title,
  points,
  tone,
}: {
  id: string;
  title: string;
  points: readonly ServicePoint[];
  tone?: "tint";
}) {
  const headingId = `${id}-title`;
  return (
    <section className={tone === "tint" ? "band" : undefined} aria-labelledby={headingId}>
      <div className="wrap staffing-faq">
        <h2 id={headingId}>{title}</h2>
        <ul className="term-list">
          {points.map((point) => (
            <li key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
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
      <article className="article">
        <PageHero
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/services", label: "Staffing solutions" },
            { label: service.h1 },
          ]}
          kicker="Staffing solutions"
          title={service.h1}
          lede={service.summary}
          photo={slug === "permanent-recruitment" ? photos.office : undefined}
        />
        <PointSection id="uses" title="Where this service is used" points={service.uses} tone="tint" />
        <PointSection id="brief" title="What the brief must include" points={service.brief} />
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
        <section className="wrap staffing-faq" aria-labelledby="sectors-title">
          <h2 id="sectors-title">Sectors this service covers</h2>
          <p className="lede">
            The same service is briefed differently in each sector. The duties still come from your site.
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
        <section className="wrap staffing-faq" aria-labelledby="other-services-title">
          <h2 id="other-services-title">Other services</h2>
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
                <Link href="/request-staff">Request staff</Link>
              </h3>
              <p>Tell us about the roles, the site and when you need people.</p>
            </li>
          </ul>
        </section>
      </article>
    </SiteShell>
  );
}
