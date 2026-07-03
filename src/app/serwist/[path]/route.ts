import { spawnSync } from "node:child_process";
import { createSerwistRoute } from "@serwist/turbopack";

const revision =
  spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout ??
  crypto.randomUUID();

const cloudfrontUrl = process.env.NEXT_PUBLIC_CLOUDFRONT_URL ?? "";

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    additionalPrecacheEntries: [{ url: "/~offline", revision }],
    swSrc: "src/app/sw.ts",
    useNativeEsbuild: true,
    esbuildOptions: {
      define: {
        "process.env.NEXT_PUBLIC_CLOUDFRONT_URL": JSON.stringify(cloudfrontUrl),
      },
    },
  });
