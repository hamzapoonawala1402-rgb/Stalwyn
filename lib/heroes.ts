export type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const wide = { width: 1280, height: 720 };
const photo = { width: 1200, height: 800 };

export const heroes = {
  home: {
    src: "/images/warehouse.webp",
    alt: "Warehouse operative walking across a distribution floor",
    ...wide,
  },
  adhoc: {
    src: "/images/hero-adhoc.jpg",
    alt: "Supervisor handing a radio to an operative at a warehouse loading bay",
    ...wide,
  },
  tempToPerm: {
    src: "/images/hero-temp-to-perm.jpg",
    alt: "Supervisor showing a colleague the work on a warehouse floor",
    ...wide,
  },
  seasonal: {
    src: "/images/industry-events.jpg",
    alt: "Event staff with radios in a venue hall",
    width: 1200,
    height: 628,
  },
  permanent: {
    src: "/images/hero-permanent.jpg",
    alt: "Operations managers looking over a warehouse floor",
    ...wide,
  },
  about: {
    src: "/images/hero-about.jpg",
    alt: "Three colleagues talking around a meeting table",
    ...wide,
  },
  contact: {
    src: "/images/photo-office.webp",
    alt: "Reception professional taking a call at an office desk",
    ...photo,
  },
  industries: {
    src: "/images/warehouse.webp",
    alt: "Warehouse operative walking across a distribution floor",
    ...wide,
  },
  transport: {
    src: "/images/photo-transport.webp",
    alt: "HGV driver beside a lorry in a transport yard",
    ...photo,
  },
  events: {
    src: "/images/photo-events.webp",
    alt: "Venue staff setting up a queue in a stadium concourse",
    ...photo,
  },
  cleaning: {
    src: "/images/photo-cleaning.webp",
    alt: "Cleaning operative wiping a desk in a commercial office",
    ...photo,
  },
  construction: {
    src: "/images/hero-construction.jpg",
    alt: "Construction operative carrying timber across a building site",
    ...wide,
  },
  healthcare: {
    src: "/images/hero-healthcare.jpg",
    alt: "Hospital staff member pushing a trolley along a corridor",
    ...wide,
  },
  office: {
    src: "/images/photo-office.webp",
    alt: "Reception professional taking a call at an office desk",
    ...photo,
  },
  warehouse: {
    src: "/images/industry-warehouse.jpg",
    alt: "Warehouse staff using a scanner in a distribution aisle",
    width: 1200,
    height: 628,
  },
  industrial: {
    src: "/images/industry-industrial.jpg",
    alt: "Production operatives assembling parts on a factory bench",
    ...wide,
  },
  clinical: {
    src: "/images/industry-clinical.jpg",
    alt: "Clinician speaking with a hospital receptionist",
    width: 1200,
    height: 628,
  },
} satisfies Record<string, HeroImage>;

export function sectorHero(slug: string): HeroImage {
  switch (slug) {
    case "3pl-warehousing":
      return heroes.warehouse;
    case "manufacturing-industrial":
      return heroes.industrial;
    case "hgv-driving-logistics":
      return heroes.transport;
    case "facilities-cleaning":
      return heroes.cleaning;
    case "clinical-healthcare":
      return heroes.clinical;
    case "event-venues":
      return heroes.seasonal;
    case "stadium-staffing":
      return heroes.events;
    case "office-administration":
      return heroes.office;
    case "construction-labour":
      return heroes.construction;
    case "non-clinical-healthcare":
      return heroes.healthcare;
    default:
      return heroes.home;
  }
}
