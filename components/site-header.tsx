import Link from "next/link";
import { CallButton } from "@/components/call-button";
import { SiteNav } from "@/components/site-nav";
import { aboutNav, industryNav, staffingNav } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header className="wrap top">
      <Link className="brand" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" width={38} height={38} />
        <span>
          Stalwyn
          <small>WORKFORCE</small>
        </span>
      </Link>
      <SiteNav staffing={staffingNav} industries={industryNav} about={aboutNav} />
      <CallButton />
    </header>
  );
}
