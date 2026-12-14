import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero, type HeroAction } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import type { HeroImage } from "@/lib/heroes";
import type { PageLink } from "@/lib/pages";

export function PageIndex({
  kicker,
  title,
  lede,
  pages,
  image,
  primary = enquireCta.primary,
  secondary = enquireCta.secondary,
}: {
  kicker: string;
  title: string;
  lede: string;
  pages: { path: string; h1: string; summary: string }[];
  image: HeroImage;
  primary?: HeroAction;
  secondary?: HeroAction;
}) {
  return (
    <SiteShell>
      <PageHero
        kicker={kicker}
        title={title}
        summary={lede}
        image={image}
        primary={primary}
        secondary={secondary}
      />
      <article className="wrap article">
        <ul className="index-list">
          {pages.map((page) => (
            <li key={page.path}>
              <h2>
                <Link href={page.path}>{page.h1}</Link>
              </h2>
              <p>{page.summary}</p>
              <Link className="button" href={page.path}>
                Read more
              </Link>
            </li>
          ))}
        </ul>
      </article>
      <CtaBand
        title="Send the brief"
        summary="Tell us the duties, the site and when you need people, or apply if you are looking for work."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}

export function indexMetadata(link: PageLink, description: string) {
  return {
    title: `${link.label} | Stalwyn Workforce`,
    description,
    alternates: { canonical: link.href },
    openGraph: {
      title: `${link.label} | Stalwyn Workforce`,
      description,
      url: link.href,
      locale: "en_GB" as const,
      type: "website" as const,
    },
  };
}
