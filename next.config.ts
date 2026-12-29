import type { NextConfig } from "next";
import { redirects } from "./src/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return redirects;
  },
  experimental: {
    // Hostinger blocca le connessioni locali durante il build: i loader di Turbopack
    // girano in thread invece che in processi. Su Node >= 24.13.1 Next ignora l'opzione:
    // su Hostinger tenere Node 22.
    turbopackPluginRuntimeStrategy: "workerThreads",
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
