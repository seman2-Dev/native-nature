import type { NextConfig } from "next";
import { resolveSiteUrl } from "./src/lib/site-url";

if (process.env.NODE_ENV === "production" && !resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL }).configured) {
  console.warn("[native-nature] NEXT_PUBLIC_SITE_URL is not set: canonical, Open Graph and sitemap URLs will point at http://localhost:3000. Set it to your public address before deploying.");
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }, { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }, { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" }],
  },
};

export default nextConfig;
