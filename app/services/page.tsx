import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { StaffingFaq } from "@/components/staffing-faq";
import { enquireCta, faqJsonLd } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { orderedServices } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";

const title = "Staffing Solutions | Stalwyn Workforce";
const description =
  "Temporary staffing, permanent recruitment, ad hoc shift cover and seasonal staffing for UK employers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", locale: "en_GB", type: "website" },
};

export default function ServicesIndex() {
  const jsonLd = JSON.stringify(faqJsonLd(getSiteUrl().origin)).replace(/</g, "\\u003c");
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        kicker="Staffing solutions"
        title="Staffing solutions"
        summary="Temporary, permanent, seasonal and ad hoc cover."
        image={heroes.home}
        primary={enquireCta.primary}
        secondary={{ href: "/sectors", label: "Industries we staff" }}
      />
      <div className="gateway gateway-pair" aria-label="Staffing">
        {orderedServices().map((service) => (
          <Link key={service.slug} className="gateway-card" href={service.path}>
            <Image src={service.image.src} alt="" fill sizes="(max-width: 820px) 100vw, 50vw" />
            <span>{service.h1}</span>
          </Link>
        ))}
      </div>
      <StaffingFaq />
      <CtaBand
        title="Tell us the role and the site"
        summary="The enquiry is where the duties, the postcode and the dates stay in one place."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
