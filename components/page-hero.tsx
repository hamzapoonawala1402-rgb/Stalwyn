import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TrackedLink } from "@/components/tracked-link";
import type { HeroImage } from "@/lib/heroes";

export type HeroAction = {
  href: string;
  label: string;
};

function HeroLink({ action, className, cta }: { action: HeroAction; className: string; cta: string }) {
  if (action.href.startsWith("/request-staff")) {
    return (
      <TrackedLink className={className} href={action.href} cta={cta}>
        {action.label}
      </TrackedLink>
    );
  }
  return (
    <Link className={className} href={action.href}>
      {action.label}
    </Link>
  );
}

export function PageHero({
  crumbs,
  kicker,
  title,
  summary,
  image,
  primary,
  secondary,
  imageNote,
}: {
  crumbs?: ReactNode;
  kicker?: string;
  title: string;
  summary: string;
  image: HeroImage;
  primary?: HeroAction;
  secondary?: HeroAction;
  imageNote?: string;
}) {
  return (
    <>
      <section className="hero">
        <Image
          className="heroPhoto"
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
        />
        <div className="wrap lead">
          {crumbs}
          {kicker ? <p className="kicker">{kicker}</p> : null}
          <h1>{title}</h1>
          <p>{summary}</p>
          {primary || secondary ? (
            <div className="cta-actions">
              {primary ? <HeroLink action={primary} className="button" cta="hero" /> : null}
              {secondary ? <HeroLink action={secondary} className="plain" cta="hero-secondary" /> : null}
            </div>
          ) : null}
        </div>
      </section>
      {imageNote ? <p className="wrap hero-note">{imageNote}</p> : null}
    </>
  );
}
