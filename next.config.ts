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
        destination: "/sectors",
        permanent: true,
      },
      {
        source: "/sectors/office-admin-recruitment",
        destination: "/sectors",
        permanent: true,
      },
      {
        source: "/sectors/commercial-cleaning-staff",
        destination: "/sectors",
        permanent: true,
      },
      {
        source: "/services/temporary-staffing",
        destination: "/services/temp-to-perm",
        permanent: true,
      },
      {
        source: "/services/seasonal-staffing",
        destination: "/services/temp-to-perm",
        permanent: true,
      },
      {
        source: "/services/temporary-seasonal-staffing",
        destination: "/services/temp-to-perm",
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
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
