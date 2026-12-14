import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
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
      <article className="wrap article">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <a href={section.href}>{section.label}</a>
          <span aria-current="page">{page.h1}</span>
        </nav>
        <p className="kicker">{section.label}</p>
        <h1>{page.h1}</h1>
        <p className="lede">{page.summary}</p>
        {page.sections.map((sectionBlock) => (
          <section key={sectionBlock.heading}>
            <h2>{sectionBlock.heading}</h2>
            {sectionBlock.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p className="actions">
          <Link className="button" href="/request-staff">
            Request staff
          </Link>
          <Link className="plain" href="/job-seekers">
            Apply for work
          </Link>
        </p>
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
    </SiteShell>
  );
}
