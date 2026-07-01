import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";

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

export default withSerwist(nextConfig);
