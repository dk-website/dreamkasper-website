import type { NextConfig } from "next";
import upwork from "./upwork-callback.config.cjs";

const nextConfig: NextConfig = {
  // Upwork OAuth handoff: serve public/upwork/callback.html at /upwork/callback with locked-down headers.
  rewrites: async () => upwork.rewrites,
  headers: async () => upwork.headers,
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
