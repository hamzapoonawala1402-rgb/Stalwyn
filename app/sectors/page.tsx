import type { Metadata } from "next";
import Link from "next/link";
import { IndustryDirectory } from "@/components/industry-directory";
import { SiteShell } from "@/components/site-shell";

const title = "Sectors We Staff | Stalwyn Workforce";
const description =
  "UK-wide staffing for 3PL and warehousing, HGV driving, construction labour, event venues, stadiums, and both non-clinical and clinical healthcare.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sectors" },
  openGraph: { title, description, url: "/sectors", locale: "en_GB", type: "website" },
};

export default function SectorsIndex() {
  return (
    <SiteShell>
      <article className="article">
        <header className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-current="page">Industries</span>
          </nav>
          <p className="kicker">Industries</p>
          <h1>Industries we staff</h1>
          <p className="lede">
            Workforce cover for the sites you operate, from warehouses and construction to venues and
            healthcare. Hotel and restaurant staffing is not supplied.
          </p>
        </header>
        <IndustryDirectory heading="Browse industries" headingLevel="h2" />
      </article>
    </SiteShell>
  );
}
