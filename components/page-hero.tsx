import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { HeroImage } from "@/lib/heroes";

export type HeroAction = {
  href: string;
  label: string;
};

export function PageHero({
  crumbs,
  kicker,
  title,
  summary,
  image,
  primary,
  secondary,
}: {
  crumbs?: ReactNode;
  kicker?: string;
  title: string;
  summary: string;
  image: HeroImage;
  primary?: HeroAction;
  secondary?: HeroAction;
}) {
  return (
    <section className="hero wrap">
      <div className="lead">
        {crumbs}
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        <p>{summary}</p>
        {primary ? (
          <Link className="button" href={primary.href}>
            {primary.label}
          </Link>
        ) : null}
        {secondary ? (
          <Link className="plain" href={secondary.href}>
            {secondary.label}
          </Link>
        ) : null}
      </div>
      <Image
        className="heroPhoto"
        src={image.src}
        alt={image.alt}
        sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1260px) 45vw, 560px"
        width={image.width}
        height={image.height}
        style={{ width: "100%", height: "auto" }}
        priority
      />
    </section>
  );
}
