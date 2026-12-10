import type { NextConfig } from "next";

// Static export for S3 + CloudFront (infrastructure/). trailingSlash matches the
// CloudFront viewer-request function, which maps /path/ to /path/index.html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
