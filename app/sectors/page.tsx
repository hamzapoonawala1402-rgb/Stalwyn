import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { enquireCta } from "@/lib/content";
import { heroes } from "@/lib/heroes";

const title = "Warehouse, HGV & Healthcare Staff | Stalwyn Workforce";
const description =
  "UK staffing for warehousing and 3PL, HGV drivers, construction labour, event venues, stadiums, healthcare, cleaning and office roles.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sectors" },
  openGraph: { title, description, url: "/sectors", locale: "en_GB", type: "website" },
};

const cards = [
  {
    id: "warehouse",
    jump: "Warehouse",
    title: "Warehousing & logistics",
    line: "Pick, pack and dispatch.",
    href: "/sectors/3pl-warehousing",
    src: "/images/industry-warehouse.jpg",
    alt: "Warehouse staff using a scanner in a 3PL aisle",
    width: 1200,
    height: 628,
  },
  {
    id: "hgv",
    jump: "HGV",
    title: "Transport & driving",
    line: "Class 1, Class 2 and yard work.",
    href: "/sectors/hgv-driving-logistics",
    src: "/images/photo-transport.webp",
    alt: "HGV driver beside a lorry in a transport yard",
    width: 1200,
    height: 800,
  },
  {
    id: "construction",
    jump: "Construction",
    title: "Construction labour supply",
    line: "Site teams for a dated phase.",
    href: "/sectors/construction-labour",
    src: "/images/hero-construction.jpg",
    alt: "Construction operative carrying timber on a UK site",
    width: 1280,
    height: 720,
  },
  {
    id: "industrial",
    jump: "Industrial",
    title: "Manufacturing & industrial",
    line: "Production, assembly and packing.",
    href: "/sectors/manufacturing-industrial",
    src: "/images/industry-industrial.jpg",
    alt: "Production operatives assembling parts on a factory bench",
    width: 1280,
    height: 720,
  },
  {
    id: "events",
    jump: "Events",
    title: "Events & hospitality",
    line: "Set-up, welcome and floor teams.",
    href: "/sectors/event-venues",
    src: "/images/industry-events.jpg",
    alt: "Event staff with radios in a venue hall",
    width: 1200,
    height: 628,
  },
  {
    id: "stadium",
    jump: "Stadiums",
    title: "Stadium & matchday staff",
    line: "Gates, concourse and fixtures.",
    href: "/sectors/stadium-staffing",
    src: "/images/photo-events.webp",
    alt: "Venue staff setting up a queue in a stadium concourse",
    width: 1200,
    height: 800,
  },
  {
    id: "healthcare",
    jump: "Healthcare",
    title: "Non-clinical healthcare",
    line: "Porters, domestics and ward hosts.",
    href: "/sectors/non-clinical-healthcare",
    src: "/images/hero-healthcare.jpg",
    alt: "Hospital staff member with a trolley in a corridor",
    width: 1280,
    height: 720,
  },
  {
    id: "clinical",
    jump: "Clinical",
    title: "Clinical healthcare",
    line: "Clinical care for hospitals.",
    href: "/sectors/clinical-healthcare",
    src: "/images/industry-clinical.jpg",
    alt: "Clinician speaking with a hospital receptionist",
    width: 1200,
    height: 628,
  },
  {
    id: "cleaning",
    jump: "Cleaning",
    title: "Facilities & cleaning",
    line: "Offices, sites and facilities.",
    href: "/sectors/facilities-cleaning",
    src: "/images/photo-cleaning.webp",
    alt: "Cleaning operative wiping a desk in a commercial office",
    width: 1200,
    height: 800,
  },
  {
    id: "office",
    jump: "Office",
    title: "Office & administration",
    line: "Reception, data entry and support.",
    href: "/sectors/office-administration",
    src: "/images/photo-office.webp",
    alt: "Receptionist taking a call at an office desk",
    width: 1200,
    height: 800,
  },
] as const;

export default function IndustriesPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Industries"
        title="Industries we staff"
        summary="Warehousing, manufacturing, transport, healthcare, events, offices and cleaning. Hotel and restaurant staffing is not supplied. Choose an industry."
        image={heroes.industries}
        primary={enquireCta.primary}
        secondary={{ href: "/services", label: "View services" }}
      />
      <section className="wrap industry-board" aria-labelledby="industries-title">
        <h2 id="industries-title">Browse by industry</h2>
        <nav className="industry-jump" aria-label="Industries">
          {cards.map((card) => (
            <a key={card.id} href={`#${card.id}`}>
              {card.jump}
            </a>
          ))}
        </nav>
        <ul className="industry-grid">
          {cards.map((card) => (
            <li key={card.id} id={card.id}>
              <Link className="industry-card" href={card.href}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 820px) 45vw, 360px"
                  style={{ width: "100%", height: "auto" }}
                />
                <span>
                  <h3>{card.title}</h3>
                  <p>{card.line}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand
        title="Tell us the site and the role"
        summary="Name the industry, the duties and the postcode."
        primary={enquireCta.primary}
        secondary={enquireCta.secondary}
      />
    </SiteShell>
  );
}
