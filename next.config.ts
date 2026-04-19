import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "skill-stad.somatrachey.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
