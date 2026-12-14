import Link from "next/link";
import { EditorialPhoto } from "@/components/editorial-photo";
import { hero } from "@/lib/content";
import { photos } from "@/lib/imagery";

export function Hero() {
  return (
    <section className="hero wrap">
      <div className="lead">
        <p className="seo-line">{hero.positioning}</p>
        <h1>{hero.title}</h1>
        <p>{hero.summary}</p>
        <div className="actions">
          <Link className="button" href={hero.primary.href}>
            {hero.primary.label}
          </Link>
          <Link className="plain" href={hero.secondary.href}>
            {hero.secondary.label}
          </Link>
        </div>
      </div>
      <EditorialPhoto
        photo={photos.warehousing}
        priority
        frame="hero"
        sizes="(max-width: 820px) calc(100vw - 48px), 640px"
      />
    </section>
  );
}
