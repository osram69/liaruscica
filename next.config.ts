import type { NextConfig } from "next";
import { redirects } from "./src/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return redirects;
  },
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
