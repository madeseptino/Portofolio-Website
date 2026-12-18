import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Halaman dibuat statis saat build. Keduanya menjadi bawaan di Next.js versi berikutnya.
  cacheComponents: true,
  partialPrefetching: true,
  // Panduan project ada di CLAUDE.md, jadi Next.js tidak perlu membuat AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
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
