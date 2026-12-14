import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Hero } from "@/components/hero";
import { SiteShell } from "@/components/site-shell";
import { difference, enquireCta } from "@/lib/content";

const gateways = [
  {
    href: "/services",
    title: "Staffing solutions",
    text: "Temporary staffing, permanent recruitment, ad hoc cover and seasonal staffing.",
  },
  {
    href: "/sectors",
    title: "Industries",
    text: "Warehousing, manufacturing, transport, healthcare, events, offices and cleaning.",
  },
  {
    href: "/about/our-approach",
    title: "Our approach",
    text: "Direct communication with the team handling your staffing, adapted as requirements change.",
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <section className="wrap sectors" aria-labelledby="position-title">
        <h2 id="position-title">{difference.title}</h2>
        <p className="lede">
          Your requirements. Our priority. {difference.summary} Your business isn&apos;t one-size-fits-all. Neither are
          we.
        </p>
      </section>
      <section className="wrap gateway" aria-label="Explore the site">
        {gateways.map((item) => (
          <Link key={item.href} href={item.href}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </Link>
        ))}
      </section>
      <CtaBand
        title="Direct communication. Flexible staffing."
        summary="Tell us the roles, the shifts and the level of support you need. We will agree a plan and change it when the requirement moves."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
