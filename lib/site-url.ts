const LOCAL_SITE_URL = "http://localhost:3000";

/** Origin for canonical, Open Graph, robots, and sitemap URLs. */
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return new URL(LOCAL_SITE_URL);
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return new URL(LOCAL_SITE_URL);
    }
    return url;
  } catch {
    return new URL(LOCAL_SITE_URL);
  }
}

export function isIndexableSite(url: URL): boolean {
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") return false;
  if (process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development") {
    return false;
  }
  return true;
}
