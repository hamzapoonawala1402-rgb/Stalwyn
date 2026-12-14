import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Page not found | Stalwyn Workforce",
  description: "That page is not on the Stalwyn Workforce site.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <article className="wrap article">
        <p className="kicker">404</p>
        <h1>Page not found</h1>
        <p className="lede">That address is not on this site. The pages below are.</p>
        <ul className="index-list">
          <li>
            <h2>
              <Link href="/">Home</Link>
            </h2>
          </li>
          <li>
            <h2>
              <Link href="/services">Staffing solutions</Link>
            </h2>
          </li>
          <li>
            <h2>
              <Link href="/sectors">Industries</Link>
            </h2>
          </li>
          <li>
            <h2>
              <Link href="/request-staff">Request staff</Link>
            </h2>
          </li>
        </ul>
      </article>
    </SiteShell>
  );
}
