import Link from "next/link";
import { contact } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="wrap foot">
      <a className="brand" href="#top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" width={32} height={32} />
        <span>
          Stalwyn
          <small>WORKFORCE</small>
        </span>
      </a>
      <div className="foot-note">
        <Link href="/sectors">Sectors</Link>
        <Link href="/locations">Locations</Link>
        <Link href="/healthcare-recruitment">Healthcare</Link>
        <Link href="/clinical-care">Clinical care</Link>
        <span>Staffing and recruitment across the United Kingdom</span>
        <address>
          <span>
            {contact.streetAddress}, {contact.addressLocality}, {contact.postalCode}
          </span>
          <a href={`tel:${contact.telephone}`}>{contact.telephoneDisplay}</a>
        </address>
      </div>
    </footer>
  );
}
