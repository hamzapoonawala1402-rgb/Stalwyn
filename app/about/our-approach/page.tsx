import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { PointSection } from "@/components/point-section";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";

const title = "Our Approach | Stalwyn Workforce";
const description =
  "Stalwyn agrees roles, shifts and the level of support with each client, then adapts the staffing plan as requirements change.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/our-approach" },
  openGraph: { title, description, url: "/about/our-approach", locale: "en_GB", type: "website" },
};

const points = [
  {
    title: "Direct communication",
    detail:
      "You work with the small team handling your staffing. The same people take the brief, propose people and pick up the phone when something changes. We do not pass the account between a different desk for each service.",
  },
  {
    title: "Agreed before anyone starts",
    detail:
      "We agree the roles, the shifts, the site and the level of support you want. Some clients want a single point of contact through a peak. Others want cover booked and then left to run. That is decided with you, not assumed.",
  },
  {
    title: "The plan can move",
    detail:
      "If headcount, sites, shift times or start dates change, tell the same team. The original brief is the baseline we adapt. A new site is a new brief, because the people who can reach it may not be the same.",
  },
  {
    title: "The right kind of request",
    detail:
      "Temporary staffing is a planned assignment. Seasonal staffing is a peak you can already date. Ad hoc cover is a named shift. Permanent recruitment is a hire you want to keep. Using the matching service keeps the plan clear.",
  },
];

export default function ApproachPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <span aria-current="page">Our approach</span>
          </nav>
        }
        kicker="About us"
        title="Our approach"
        summary="Your requirements. Our priority. Staffing is agreed around the way your business actually runs, then adjusted when that changes."
        image={heroes.about}
        imageNote="Illustrative photograph of a working conversation. It does not show a Stalwyn client."
        primary={enquireCta.primary}
        secondary={{ href: "/about/compliance", label: "Compliance and quality" }}
      />
      <PointSection id="approach" title="How a brief is handled" points={points} />
      <section className="wrap staffing-faq">
        <h2>What we will not pretend</h2>
        <p className="lede">
          We do not publish a turnaround in hours, a fill rate, or a promise that every shift can be covered. Whether
          people can be proposed depends on the duties, any licence or check, and who can reach the postcode.
        </p>
        <p className="actions">
          <Link className="button" href="/insights/what-to-include-in-a-staffing-brief">
            What to include in a brief
          </Link>
        </p>
      </section>
      <CtaBand
        title="Staffing built around your business"
        summary="Direct communication. Flexible staffing."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
