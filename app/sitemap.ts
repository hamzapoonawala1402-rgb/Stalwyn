import type { MetadataRoute } from "next";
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
  ];
}
