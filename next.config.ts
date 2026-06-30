import type { NextConfig } from "next";
import withSerwist from "@serwist/next";

const cloudfrontUrl = process.env.NEXT_PUBLIC_CLOUDFRONT_URL ?? "";
const hostname = cloudfrontUrl ? new URL(cloudfrontUrl).hostname : "";

const nextConfig: NextConfig = {
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname,
      },
    ],
  },
};

export default withSerwist({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
})(nextConfig);
