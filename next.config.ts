import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Sources top out at 1920px; fewer widths means fewer optimized copies cached on Vercel
  images: {
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days
  },
  // Keep old Wix URLs and the former Classes / Pricing pages working on the single page
  async redirects() {
    return [
      { source: "/classes", destination: "/#classes", permanent: true },
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/book-online", destination: "/#classes", permanent: true },
      { source: "/booking-calendar/:path*", destination: "/#classes", permanent: true },
      { source: "/pricing-plans/:path*", destination: "/#pricing", permanent: true },
      { source: "/blank", destination: "/privacy", permanent: true },
      { source: "/blank-1", destination: "/", permanent: true },
      { source: "/blank-2", destination: "/terms", permanent: true },
      { source: "/blank-3", destination: "/refund", permanent: true },
      { source: "/blank-4", destination: "/", permanent: true },
    ];
  },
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
