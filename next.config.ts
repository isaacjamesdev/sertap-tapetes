import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    loader: 'default',
  },
  // Disable image optimization for static export
  experimental: {
    optimizeCss: false,
  },
};

export default nextConfig;
