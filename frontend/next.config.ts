import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack configuration (replaces deprecated experimental.turbo)
  turbopack: {
    root: __dirname,
  },
  // Output configuration for production
  output: 'standalone',
  // Image optimization
  images: {
    domains: ['localhost'],
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  },
};

export default nextConfig;
