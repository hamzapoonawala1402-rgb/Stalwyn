import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
        url: "/images/warehouse.webp",
        alt: "Warehouse operative on a distribution floor",
        width: 1280,
        height: 720,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
    images: ["/images/warehouse.webp"],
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
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18623896216" strategy="afterInteractive" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PCFZM576" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', 'AW-18623896216');
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
    'send_to': 'AW-18623896216/7o1QCJDqns0dEJi1yLBF',
    'value': 1.0,
    'currency': 'USD',
    'event_callback': callback
  });
  return false;
}
window.gtag_report_conversion = gtag_report_conversion;`,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {children}
      </body>
    </html>
  );
}
