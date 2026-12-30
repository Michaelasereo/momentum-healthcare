import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photography from Pexels (free licence) until the client supplies their own.
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" },
      // Images uploaded through the CMS (Supabase Storage, public "media" bucket).
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
  // CV uploads go through a Server Action; Vercel caps request bodies at 4.5 MB.
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
      // Forms work on every address the site is reachable at.
      allowedOrigins: ["www.momentumhealthcare.org", "momentumhealthcare.org", "momentum-healthcare.vercel.app"],
    },
  },
  // Service renamed from "Health Media Management" (Dec 2026); keep old links working.
  async redirects() {
    return [{ source: "/services/health-media-management", destination: "/services/health-digital-marketing", permanent: true }];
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
