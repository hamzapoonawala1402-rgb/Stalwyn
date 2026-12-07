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
        destination: "/services/temporary-seasonal-staffing",
        permanent: true,
      },
      {
        source: "/services/seasonal-staffing",
        destination: "/services/temporary-seasonal-staffing",
        permanent: true,
      },
      {
        source: "/services/ad-hoc-cover",
        destination: "/services/ad-hoc-emergency-cover",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
