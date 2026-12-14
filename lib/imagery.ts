export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
};

export const imageDisclosure =
  "Illustrative photograph. It does not show a Stalwyn employee, placement or client.";

export const photos = {
  warehousing: {
    src: "/images/stalwyn/warehousing-logistics.webp",
    alt: "Warehouse supervisor holding a tablet, with colleagues on a distribution floor",
    width: 1024,
    height: 576,
    objectPosition: "70% 40%",
  },
  manufacturing: {
    src: "/images/stalwyn/manufacturing-industrial.webp",
    alt: "Two manufacturing technicians inspecting a precision metal component",
    width: 1024,
    height: 576,
    objectPosition: "50% 42%",
  },
  transport: {
    src: "/images/stalwyn/transport-driving.webp",
    alt: "Transport supervisor with a clipboard standing beside a commercial lorry",
    width: 1024,
    height: 576,
    objectPosition: "58% 45%",
  },
  construction: {
    src: "/images/stalwyn/construction.webp",
    alt: "Construction professionals in hard hats reviewing plans on site",
    width: 1024,
    height: 576,
    objectPosition: "32% 40%",
  },
  office: {
    src: "/images/stalwyn/office-administration.webp",
    alt: "Office professional discussing documents with a colleague",
    width: 1024,
    height: 576,
    objectPosition: "42% 28%",
  },
  facilities: {
    src: "/images/stalwyn/facilities-management.webp",
    alt: "Facilities team inspecting a glazed commercial lobby",
    width: 1024,
    height: 682,
    objectPosition: "36% 42%",
  },
  events: {
    src: "/images/photo-events.webp",
    alt: "Venue staff setting up a queue in a stadium concourse",
    width: 1200,
    height: 800,
    objectPosition: "center",
  },
  cleaning: {
    src: "/images/photo-cleaning.webp",
    alt: "Cleaning operative wiping a desk in a commercial office",
    width: 1200,
    height: 800,
    objectPosition: "center",
  },
} as const satisfies Record<string, Photo>;

const sectorImageBySlug: Record<string, Photo> = {
  "3pl-warehousing": photos.warehousing,
  "hgv-driving-logistics": photos.transport,
  "construction-labour": photos.construction,
  "event-venues": photos.events,
  "stadium-staffing": photos.events,
};

export function sectorPhoto(slug: string): Photo | undefined {
  return sectorImageBySlug[slug];
}

export type IndustryPreview = {
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  image?: Photo;
};

export const industryPreviews: IndustryPreview[] = [
  {
    title: "Warehousing & 3PL",
    summary: "Pick, pack, inventory and dispatch cover, including peaks you can already date.",
    href: "/sectors/3pl-warehousing",
    linkLabel: "View warehousing",
    image: photos.warehousing,
  },
  {
    title: "Manufacturing",
    summary: "Production and assembly cover, shaped around the line, the shifts and the site.",
    href: "/request-staff?industry=Light%20Industrial",
    linkLabel: "Request staff",
    image: photos.manufacturing,
  },
  {
    title: "Transport & driving",
    summary: "HGV and yard cover for the routes, vehicles and start times you name.",
    href: "/sectors/hgv-driving-logistics",
    linkLabel: "View transport",
    image: photos.transport,
  },
  {
    title: "Construction",
    summary: "Site labour for the phase, the gate and the cards that induction accepts.",
    href: "/sectors/construction-labour",
    linkLabel: "View construction",
    image: photos.construction,
  },
  {
    title: "Office & administration",
    summary: "Reception, administration and office support for teams that need continuity.",
    href: "/request-staff?industry=Administrative%20Roles",
    linkLabel: "Request staff",
    image: photos.office,
  },
  {
    title: "Facilities management",
    summary: "Operational support for commercial buildings, agreed around the tasks and the site.",
    href: "/request-staff",
    linkLabel: "Request staff",
    image: photos.facilities,
  },
  {
    title: "Cleaning",
    summary: "Commercial and site cleaning, briefed around the areas, the frequency and the products.",
    href: "/request-staff?industry=Cleaning%20Staff",
    linkLabel: "Request staff",
    image: photos.cleaning,
  },
  {
    title: "Events & hospitality",
    summary: "Set-up, guest welcome and floor support for venues, grounds and event companies.",
    href: "/sectors/event-venues",
    linkLabel: "View events",
    image: photos.events,
  },
  {
    title: "Stadium staffing",
    summary: "Matchday teams for sports grounds, briefed around the fixture, the posts and the gate.",
    href: "/sectors/stadium-staffing",
    linkLabel: "View stadium staffing",
  },
  {
    title: "Clinical and non-clinical healthcare",
    summary: "Hospital and care-setting support, with clinical and non-clinical briefs kept separate.",
    href: "/sectors/non-clinical-healthcare",
    linkLabel: "View healthcare",
  },
];
