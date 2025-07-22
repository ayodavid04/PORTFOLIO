import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow your phone or any LAN device to access dev assets like /_next/*
  experimental: {
    allowedDevOrigins: ['http://192.168.0.56:3000'],
  },
};

export default nextConfig;
