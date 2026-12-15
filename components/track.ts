"use client";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, string>[];
  gtag?: (...args: unknown[]) => void;
  gtag_report_conversion?: (url?: string) => boolean;
  plausible?: (event: string, options?: { props: Record<string, string> }) => void;
};

const blockedKeys = new Set(["email", "name", "phone", "telephone", "company", "message"]);

/** Records a non-personal event. Field values from enquiry forms are never included. */
export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const safe: Record<string, string> = { event };
  for (const [key, value] of Object.entries(params)) {
    if (blockedKeys.has(key)) continue;
    if (typeof value !== "string" || value.length > 120 || value.includes("@")) continue;
    safe[key] = value;
  }
  const target = window as AnalyticsWindow;
  target.dataLayer = target.dataLayer ?? [];
  target.dataLayer.push(safe);
  const { event: name, ...rest } = safe;
  if (typeof target.gtag === "function") target.gtag("event", name, rest);
  if (typeof target.plausible === "function") target.plausible(name, { props: rest });
}

/** Google Ads "Submit lead form" conversion. Navigates only when a url is given. */
export function gtag_report_conversion(url?: string) {
  if (typeof window === "undefined") return false;
  const report = (window as AnalyticsWindow).gtag_report_conversion;
  if (typeof report !== "function") return false;
  return report(url);
}
