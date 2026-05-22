import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  serverExternalPackages: ["@neplex/vectorizer", "@remotion/renderer", "@remotion/bundler"],
};

export default nextConfig;
