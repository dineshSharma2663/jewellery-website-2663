import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Demo photography is served from Unsplash (free licence). Replace with the store's
    // own photos in /public and this list can be emptied.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
    formats: ["image/avif", "image/webp"],
    // Widths capped at 2560px: sharp on retina laptops without 3840px downloads.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560],
    imageSizes: [96, 160, 256, 384],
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
