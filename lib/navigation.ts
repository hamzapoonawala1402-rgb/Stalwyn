import { sectors } from "./sectors";
import { orderedServices } from "./services";

export type NavLink = { href: string; label: string };

const industryOrder = [
  "3pl-warehousing",
  "manufacturing-industrial",
  "hgv-driving-logistics",
  "facilities-cleaning",
  "clinical-healthcare",
  "non-clinical-healthcare",
  "event-venues",
  "office-administration",
  "construction-labour",
  "stadium-staffing",
];

export const staffingNav: NavLink[] = [
  { href: "/services", label: "Overview" },
  ...orderedServices().map((service) => ({ href: service.path, label: service.formLabel })),
];

export const industryNav: NavLink[] = [
  { href: "/sectors", label: "Overview" },
  ...industryOrder.map((slug) => {
    const sector = sectors.find((item) => item.slug === slug);
    if (!sector) throw new Error(`Missing sector ${slug}`);
    return { href: sector.path, label: sector.navLabel };
  }),
];

export const aboutNav: NavLink[] = [
  { href: "/about", label: "About us" },
  { href: "/about/our-approach", label: "Our approach" },
  { href: "/about/compliance", label: "Compliance & quality" },
  { href: "/contact", label: "Contact" },
  { href: "/locations", label: "Where we work" },
];
