import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Project Passport URLs are permanent and shared in referrals: keep the trailing slash form.
  trailingSlash: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "www.green-cold.co.id" }],
  },
};

export default nextConfig;
