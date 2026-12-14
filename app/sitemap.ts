import type { MetadataRoute } from "next";
import { healthcareEngland } from "@/lib/healthcare-england";
import { locations } from "@/lib/locations";
import { pagesByKind } from "@/lib/pages";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";
import { getSiteUrl, isIndexableSite } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  if (!isIndexableSite(site)) return [];
  return [
    {
      url: new URL("/", site).href,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/sectors", site).href,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/services", site).href,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/request-staff", site).href,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: new URL("/job-seekers", site).href,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: new URL("/about", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: new URL("/about/our-approach", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: new URL("/about/compliance", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: new URL("/contact", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: new URL("/insights", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...pagesByKind("insight").map((page) => ({
      url: new URL(page.path, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...sectors.map((sector) => ({
      url: new URL(sector.path, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...services.map((service) => ({
      url: new URL(service.path, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: new URL(healthcareEngland.path, site).href,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/locations", site).href,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/locations/leeds-staffing-agency", site).href,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...locations.map((region) => ({
      url: new URL(region.path, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
