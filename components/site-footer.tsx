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
        <Link href="/request-staff">Request staff</Link>
        <Link href="/job-seekers">Job seekers</Link>
        <Link href="/sectors">Industries</Link>
        <Link href="/services">Solutions</Link>
        <Link href="/locations">Locations</Link>
        <span>Staffing and recruitment across the United Kingdom</span>
        <address>
          <span>
            {contact.display}
          </span>
          <a href={`tel:${contact.telephone}`}>{contact.telephoneDisplay}</a>
        </address>
      </div>
    </footer>
  );
}
