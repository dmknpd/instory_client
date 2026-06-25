import type { NextConfig } from "next";

const cloudfrontUrl = process.env.NEXT_PUBLIC_CLOUDFRONT_URL ?? "";
const hostname = cloudfrontUrl ? new URL(cloudfrontUrl).hostname : "";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname,
      },
    ],
  },
};

export default nextConfig;
