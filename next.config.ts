import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dynamic API routes are allowed (no output: "export")
  // This enables both server-side API routes and static page generation
  
  trailingSlash: true,
  
  images: {
    unoptimized: true, // Required for Capacitor
  },
  
  // For Capacitor builds, we'll use a custom build script
  // that generates static pages while keeping API routes functional
  // in the deployed server version
};

export default nextConfig;
