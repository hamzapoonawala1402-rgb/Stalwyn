import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Hero } from "@/components/hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";

const gateways = [
  {
    href: "/services",
    title: "Staffing",
    image: heroes.adhoc,
  },
  {
    href: "/sectors",
    title: "Industries",
    image: heroes.industrial,
  },
  {
    href: "/about/our-approach",
    title: "Our approach",
    image: heroes.about,
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <section className="gateway" aria-label="Explore the site">
        {gateways.map((item) => (
          <Link key={item.href} href={item.href} className="gateway-card">
            <Image src={item.image.src} alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
            <span>{item.title}</span>
          </Link>
        ))}
      </section>
      <CtaBand
        title="Request staff"
        summary="Tell us the roles, the site and the shifts."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
