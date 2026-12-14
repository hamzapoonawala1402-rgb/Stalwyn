import type { Metadata, Viewport } from "next";
import { buildJsonLd, site } from "@/lib/content";
import { getSiteUrl, isIndexableSite } from "@/lib/site-url";
import "./globals.css";

const siteUrl = getSiteUrl();
const indexable = isIndexableSite(siteUrl);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  icons: { icon: "/brand/mark.svg" },
  robots: indexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    title: site.title,
    description: site.shortDescription,
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    images: [
      {
        url: "/images/stalwyn/warehousing-logistics.webp",
        alt: "Warehouse supervisor holding a tablet, with colleagues on a distribution floor",
        width: 1024,
        height: 576,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
    images: ["/images/stalwyn/warehousing-logistics.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1d2c26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = JSON.stringify(buildJsonLd(siteUrl.origin)).replace(/</g, "\\u003c");
  return (
    <html lang="en-GB">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {children}
      </body>
    </html>
  );
}
