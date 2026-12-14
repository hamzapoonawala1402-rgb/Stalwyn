import type { Metadata } from "next";
import { CandidateApplication } from "@/components/candidate-application";
import { EmployerEnquiry } from "@/components/employer-enquiry";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { contact } from "@/lib/content";
import { heroes } from "@/lib/heroes";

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
        summary="Email, call, or use a form. Employer enquiries and job applications both come to the same team."
        image={heroes.contact}
        primary={{ href: "#employers", label: "Send an enquiry" }}
        secondary={{ href: "#jobseekers", label: "Apply for work" }}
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
      </section>
      <EmployerEnquiry />
      <CandidateApplication />
    </SiteShell>
  );
}
