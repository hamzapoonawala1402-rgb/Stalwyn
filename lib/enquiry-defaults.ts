import { orderedServices } from "./services";
import { sectors } from "./sectors";

const serviceAliases: Record<string, string> = {};
for (const service of orderedServices()) {
  serviceAliases[service.slug] = service.formLabel;
  serviceAliases[service.formLabel.toLowerCase()] = service.formLabel;
}
Object.assign(serviceAliases, {
  temporary: "Temporary staffing",
  seasonal: "Seasonal staffing",
  permanent: "Permanent recruitment",
  "permanent-recruitment": "Permanent recruitment",
  "permanent-hires": "Permanent recruitment",
  "ad-hoc": "Ad hoc staffing",
  adhoc: "Ad hoc staffing",
  "ad-hoc-staffing": "Ad hoc staffing",
  "temp-to-perm": "Temporary staffing",
});

const industryAliases: Record<string, string> = {};
for (const sector of sectors) {
  industryAliases[sector.slug] = sector.navLabel;
  industryAliases[sector.navLabel.toLowerCase()] = sector.navLabel;
}
Object.assign(industryAliases, {
  warehousing: "Warehousing & logistics",
  logistics: "Warehousing & logistics",
  "3pl": "Warehousing & logistics",
  manufacturing: "Manufacturing & industrial",
  industrial: "Manufacturing & industrial",
  transport: "Transport & driving",
  driving: "Transport & driving",
  hgv: "Transport & driving",
  cleaning: "Facilities & cleaning",
  facilities: "Facilities & cleaning",
  clinical: "Clinical healthcare",
  "non-clinical": "Non-clinical healthcare",
  events: "Events & hospitality",
  hospitality: "Events & hospitality",
  office: "Office & administration",
  administration: "Office & administration",
  admin: "Office & administration",
  construction: "Construction labour",
  stadium: "Stadium staffing",
});

export function requestStaffHref(input?: { service?: string; industry?: string; source?: string }) {
  const params = new URLSearchParams();
  if (input?.service) params.set("service", input.service);
  if (input?.industry) params.set("industry", input.industry);
  if (input?.source) params.set("source", input.source);
  const query = params.toString();
  return query ? `/request-staff?${query}` : "/request-staff";
}

export function resolveSource(raw: string | undefined) {
  if (!raw) return "";
  const value = raw.trim();
  if (!/^\/[a-z0-9/-]{1,80}$/.test(value)) return "";
  return value;
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function resolveOption(raw: string | undefined, aliases: Record<string, string>, options: readonly string[]) {
  if (!raw) return "";
  const value = raw.trim();
  if (options.includes(value)) return value;
  const mapped = aliases[value.toLowerCase()];
  return mapped && options.includes(mapped) ? mapped : "";
}

export function enquiryDefaults(params: Record<string, string | string[] | undefined>) {
  const serviceOptions = orderedServices().map((service) => service.formLabel);
  const industryOptions = [...new Set(sectors.map((sector) => sector.navLabel)), "Other"];
  return {
    "Staffing solution": resolveOption(first(params.service), serviceAliases, serviceOptions),
    Industry: resolveOption(first(params.industry), industryAliases, industryOptions),
    "Source page": resolveSource(first(params.source)),
  };
}
