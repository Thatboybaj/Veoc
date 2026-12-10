import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Vimeo serves the showreel cover (lib/vimeo.ts).
    remotePatterns: [{ protocol: "https", hostname: "i.vimeocdn.com" }],
    // 90 is used for product screens and case-study covers (lib/image.ts): small UI text needs it.
    qualities: [75, 90],
    // 2560 and 3200 sit between the defaults so large and high-DPI screens are not sent a 3840 file.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3200, 3840],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
