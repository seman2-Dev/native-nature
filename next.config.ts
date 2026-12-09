import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
<<<<<<< HEAD
    remotePatterns: [{ protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" }],
=======
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }, { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }, { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" }],
>>>>>>> 42bf7b9 (chore: initialize Next.js project tooling)
  },
};

export default nextConfig;
