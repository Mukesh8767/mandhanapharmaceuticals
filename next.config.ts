import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'mandhana-pharma-media.s3.ap-south-1.amazonaws.com',
      },
    ],
  },
};

export default nextConfig;
