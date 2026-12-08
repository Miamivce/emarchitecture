import type { NextConfig } from "next";

// media in /public keeps its file name, so cache it for a month rather than forever
const month = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  // one styled 404 for both language layouts
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/vijverhuis/:path*", headers: [{ key: "Cache-Control", value: month }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: month }] },
    ];
  },
};

export default nextConfig;
