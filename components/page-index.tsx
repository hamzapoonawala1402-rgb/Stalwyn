import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import type { PageLink } from "@/lib/pages";

export function PageIndex({
  kicker,
  title,
  lede,
  pages,
}: {
  kicker: string;
  title: string;
  lede: string;
  pages: { path: string; h1: string; summary: string }[];
}) {
  return (
    <SiteShell>
      <article className="wrap article">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">{kicker}</span>
        </nav>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        <ul className="index-list">
          {pages.map((page) => (
            <li key={page.path}>
              <h2>
                <a href={page.path}>{page.h1}</a>
              </h2>
              <p>{page.summary}</p>
            </li>
          ))}
        </ul>
      </article>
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
