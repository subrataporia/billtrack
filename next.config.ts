import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Hostinger's build sandbox refuses loopback TCP connections, which the default
    // 'childProcesses' strategy needs to run the Tailwind loader on globals.css.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },

  cacheComponents: true,
  // Dev only: let phones/laptops on the local network open the dev server
  // (http://<this-mac's-ip>:3000). `*` = one label, so this covers any
  // 192.168.x.x address even if the router gives this Mac a new IP.
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    // Optimized images are cached by URL (4 h, no way to invalidate), so a file
    // replaced in public/ under the same name kept showing the old version.
    // In dev, serve the files from public/ as they are; production still optimizes.
    unoptimized: process.env.NODE_ENV === "development",
  },
  partialPrefetching: true,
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
