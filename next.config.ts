import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/sectors/warehouse-logistics-recruitment",
        destination: "/sectors/3pl-warehousing",
        permanent: true,
      },
      {
        source: "/sectors/hgv-transport-recruitment",
        destination: "/sectors/hgv-driving-logistics",
        permanent: true,
      },
      {
        source: "/sectors/events-venues-staffing",
        destination: "/sectors/event-venues",
        permanent: true,
      },
      {
        source: "/sectors/non-clinical-support",
        destination: "/sectors/non-clinical-healthcare",
        permanent: true,
      },
      {
        source: "/sectors/light-industrial-staffing",
        destination: "/sectors/manufacturing-industrial",
        permanent: true,
      },
      {
        source: "/sectors/office-admin-recruitment",
        destination: "/sectors/office-administration",
        permanent: true,
      },
      {
        source: "/sectors/commercial-cleaning-staff",
        destination: "/sectors/facilities-cleaning",
        permanent: true,
      },
      {
        source: "/services/temporary-seasonal-staffing",
        destination: "/services/temporary-staffing",
        permanent: true,
      },
      {
        source: "/services/temp-to-perm",
        destination: "/services/temporary-staffing",
        permanent: true,
      },
      {
        source: "/services/ad-hoc-cover",
        destination: "/services/ad-hoc",
        permanent: true,
      },
      {
        source: "/services/ad-hoc-emergency-cover",
        destination: "/services/ad-hoc",
        permanent: true,
      },
      {
        source: "/services/permanent-recruitment",
        destination: "/services/permanent-hires",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/sectors",
        permanent: true,
      },
      {
        source: "/staffing-solutions",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/employers",
        destination: "/request-staff",
        permanent: true,
      },
      {
        source: "/work-for-us",
        destination: "/job-seekers",
        permanent: true,
      },
      {
        source: "/jobseekers",
        destination: "/job-seekers",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/our-approach",
        destination: "/about/our-approach",
        permanent: true,
      },
      {
        source: "/compliance",
        destination: "/about/compliance",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
