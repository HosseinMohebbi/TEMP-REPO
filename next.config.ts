import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/panel",
        permanent: false,
      },
      {
        source: "/admin/settings/users",
        destination: "/panel/user-management",
        permanent: false,
      },
      {
        source: "/admin/settings/providers",
        destination: "/panel/supplier-policies",
        permanent: false,
      },
      {
        source: "/admin/settings/warehouse",
        destination: "/panel/inventory",
        permanent: false,
      },
      {
        source: "/admin/settings/warehouse/:stockId/storage-positions",
        destination: "/panel/inventory/:stockId/storage-positions",
        permanent: false,
      },
      {
        source: "/admin/settings/warehouse/:stockId/managers",
        destination: "/panel/inventory/:stockId/managers",
        permanent: false,
      },
      {
        source: "/admin/:path*",
        destination: "/panel",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
