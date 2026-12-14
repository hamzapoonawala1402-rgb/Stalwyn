import Link from "next/link";
import { CallButton } from "@/components/call-button";
import { nav } from "@/lib/content";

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
      <nav aria-label="Main">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <CallButton />
    </header>
  );
}
