import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { contact } from "@/lib/content";
import { heroes } from "@/lib/heroes";
import { requestStaffHref } from "@/lib/enquiry-defaults";

const title = "Contact Us | Stalwyn Workforce";
const description =
  "Contact Stalwyn Workforce at Info@stalwynworkforce.com or +44 7879 450212. Office: Limewood Approach, Leeds, LS14 1G.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", locale: "en_GB", type: "website" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Contact"
        title="Contact us"
        summary="Call, email, or send a staffing enquiry. Employer requests and job applications both come to the same team in Leeds."
        image={heroes.contact}
        imageNote="Illustrative photograph of a reception desk. It does not show the Stalwyn office or a client."
        primary={{ href: requestStaffHref({ source: "/contact" }), label: "Request staff" }}
        secondary={{ href: "/job-seekers", label: "Job seekers" }}
      />
      <section className="wrap sectors" aria-labelledby="reach-title">
        <h2 id="reach-title">How to reach us</h2>
        <ul className="contact-panel">
          <li>
            <span>Email</span>
            <a href={`mailto:${contact.email}`}>{contact.emailDisplay}</a>
          </li>
          <li>
            <span>Phone</span>
            <a href={`tel:${contact.telephone}`}>{contact.telephoneDisplay}</a>
          </li>
          <li>
            <span>Office</span>
            <p>
              {contact.streetAddress}, {contact.addressLocality}, {contact.postalCode}
            </p>
          </li>
        </ul>
        <p className="lede">
          An enquiry is best made on the form, so the roles, the location and the timeframe stay in one place. The
          office address is not a substitute for the postcode of the site where people will work.
        </p>
        <p className="actions">
          <Link className="button" href="/request-staff">
            Request staff
          </Link>
          <Link className="plain" href="/locations/leeds-staffing-agency">
            Leeds office
          </Link>
        </p>
      </section>
    </SiteShell>
  );
}
