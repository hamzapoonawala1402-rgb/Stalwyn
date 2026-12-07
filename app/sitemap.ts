import type { MetadataRoute } from "next";
import { sectors } from "@/lib/sectors";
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
    ...sectors.map((sector) => ({
      url: new URL(sector.path, site).href,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
