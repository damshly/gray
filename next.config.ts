import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export writes one folder per route containing index.html, which is
  // what the Hostinger/LiteSpeed document root expects. Without this the build
  // emits `leistungen.html` while the server resolves `/leistungen` to the
  // `leistungen/` directory and answers 403.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;