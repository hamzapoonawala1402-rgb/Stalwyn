import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { kindLabel, type InfoPage } from "@/lib/pages";
import { getSiteUrl } from "@/lib/site-url";

export function InfoPageView({ page }: { page: InfoPage }) {
  const section = kindLabel[page.kind];
  const origin = getSiteUrl().origin;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": page.kind === "service" ? "Service" : "WebPage",
    "@id": `${origin}${page.path}`,
    name: page.h1,
    description: page.description,
    url: `${origin}${page.path}`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${origin}/#website` },
    ...(page.kind === "service"
      ? {
          provider: { "@id": `${origin}/#organization` },
          areaServed: { "@type": "Country", name: "United Kingdom" },
        }
      : { about: { "@id": `${origin}/#organization` } }),
  }).replace(/</g, "\\u003c");

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href={section.href}>{section.label}</Link>
            <span aria-current="page">{page.h1}</span>
          </nav>
        }
        kicker={section.label}
        title={page.h1}
        summary={page.summary}
        image={page.kind === "location" ? heroes.home : heroes.office}
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
      <article className="wrap article prose">
        {page.sections.map((sectionBlock) => (
          <section key={sectionBlock.heading}>
            <h2>{sectionBlock.heading}</h2>
            {sectionBlock.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <aside className="related" aria-labelledby="related-title">
          <h2 id="related-title">Related</h2>
          <ul>
            {page.related.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { rel: "noopener noreferrer", target: "_blank" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </article>
      <CtaBand
        title="Talk to the team"
        summary="Send an employer enquiry, or apply if you are looking for work."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
