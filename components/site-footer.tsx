import Link from "next/link";
import { contact } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="wrap foot">
      <Link className="brand" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" width={32} height={32} />
        <span>
          Stalwyn
          <small>WORKFORCE</small>
        </span>
      </Link>
      <div className="foot-note">
        <Link href="/services">Staffing solutions</Link>
        <Link href="/sectors">Industries</Link>
        <Link href="/about">About us</Link>
        <Link href="/insights">Insights</Link>
        <Link href="/request-staff">Request staff</Link>
        <Link href="/job-seekers">Job seekers</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/locations">Where we work</Link>
        <span>Staffing across the United Kingdom</span>
        <address>
          <span>
            {contact.streetAddress}, {contact.addressLocality}, {contact.postalCode}
          </span>
          <a href={`mailto:${contact.email}`}>{contact.emailDisplay}</a>
          <a href={`tel:${contact.telephone}`}>{contact.telephoneDisplay}</a>
        </address>
      </div>
    </footer>
  );
}
