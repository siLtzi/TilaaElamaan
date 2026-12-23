import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "behold.pictures" },
      { protocol: "https", hostname: "cdn.behold.pictures" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        condition: { content: /@import\s+["']tailwindcss(?:["'/])/ },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
