import Link from "next/link";
import { EditorialPhoto } from "@/components/editorial-photo";
import type { Photo } from "@/lib/imagery";

export function PageHero({
  crumbs,
  kicker,
  title,
  lede,
  photo,
}: {
  crumbs: { href?: string; label: string }[];
  kicker: string;
  title: string;
  lede: string;
  photo?: Photo;
}) {
  return (
    <header className={`wrap page-hero${photo ? " has-photo" : ""}`}>
      <div>
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb) =>
            crumb.href ? (
              <Link key={crumb.href} href={crumb.href}>
                {crumb.label}
              </Link>
            ) : (
              <span key={crumb.label} aria-current="page">
                {crumb.label}
              </span>
            ),
          )}
        </nav>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        <p className="actions">
          <Link className="button" href="/request-staff">
            Request staff
          </Link>
          <Link className="plain" href="/job-seekers">
            Apply for work
          </Link>
        </p>
      </div>
      {photo ? (
        <EditorialPhoto
          photo={photo}
          frame="intro"
          sizes="(max-width: 820px) calc(100vw - 48px), 560px"
        />
      ) : null}
    </header>
  );
}
