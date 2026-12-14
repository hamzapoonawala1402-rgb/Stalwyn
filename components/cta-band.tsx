import Link from "next/link";
import type { HeroAction } from "@/components/page-hero";
import { TrackedLink } from "@/components/tracked-link";

export function CtaBand({
  title,
  summary,
  primary,
  secondary,
}: {
  title: string;
  summary: string;
  primary: HeroAction;
  secondary?: HeroAction;
}) {
  return (
    <section className="difference" aria-labelledby="cta-title">
      <div className="wrap difference-inner">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{summary}</p>
        </div>
        <div className="cta-actions">
          {primary.href.startsWith("/request-staff") ? (
            <TrackedLink className="button button-light" href={primary.href} cta="band">
              {primary.label}
            </TrackedLink>
          ) : (
            <Link className="button button-light" href={primary.href}>
              {primary.label}
            </Link>
          )}
          {secondary ? (
            <Link className="plain" href={secondary.href}>
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
