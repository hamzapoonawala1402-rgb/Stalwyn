import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { PointSection } from "@/components/point-section";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";

const title = "Compliance & Quality | Stalwyn Workforce";
const description =
  "How Stalwyn checks right to work, licences and disclosure before proposing people. No accreditation is claimed unless it is held.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/compliance" },
  openGraph: { title, description, url: "/about/compliance", locale: "en_GB", type: "website" },
};

const points = [
  {
    title: "Right to work",
    detail:
      "Right to work in the UK is checked before a person starts. A start date on the brief is not a reason to skip it, including on short-notice cover.",
  },
  {
    title: "Licences and tickets, where the duty needs them",
    detail:
      "An HGV category, a Driver CPC or tachograph card, a forklift record, a CSCS card or an SIA licence is asked for when the duty requires it. We do not issue those certificates, and we do not assume one from a job title.",
  },
  {
    title: "Disclosure and clinical checks",
    detail:
      "A basic DBS check is requested where you ask for one. A standard or enhanced check is requested only where the role is eligible and the brief asks. Clinical registrations are requested only when the brief names them. An enhanced certificate is not automatic.",
  },
  {
    title: "Duties that need a closer look",
    detail:
      "The enquiry asks you to flag HGV driving, food or drink production and packing, cleaning food-production lines, event security or refusing entry, and personal care. Those briefs are reviewed before anyone is proposed.",
  },
  {
    title: "What is not claimed",
    detail:
      "Recruitment & Employment Confederation membership, the SIA Approved Contractor Scheme, Road Haulage Association membership, Care Quality Commission registration, an NHS framework place and crowd-management accreditation are not stated as held. We do not publish performance figures.",
  },
];

export default function CompliancePage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <span aria-current="page">Compliance and quality</span>
          </nav>
        }
        kicker="About us"
        title="Compliance and quality"
        summary="Checks follow the duty. A short deadline does not remove them. This page describes that practice. It is not a certificate and it is not legal advice."
        image={heroes.office}
        imageNote="Illustrative photograph of office work. It does not show a Stalwyn client."
        primary={enquireCta.primary}
        secondary={{ href: "/insights/agency-worker-regulations", label: "Agency worker regulations" }}
      />
      <PointSection id="checks" title="Before anyone is proposed" points={points} />
      <section className="wrap staffing-faq">
        <h2>Agency workers&apos; rights</h2>
        <p className="lede">
          A short explanation of the Agency Workers Regulations, including what it does not decide for a particular
          contract, is in the insights section. Use the official GOV.UK guidance when you need a legal position.
        </p>
        <p className="actions">
          <Link className="button" href="/insights/agency-worker-regulations">
            Read the summary
          </Link>
          <Link className="plain" href="/about/our-approach">
            Our approach
          </Link>
        </p>
      </section>
      <CtaBand
        title="Send the duties with the enquiry"
        summary="Flag anything that needs a closer look. We would rather see it on the brief than discover it later."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
