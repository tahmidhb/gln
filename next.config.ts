import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow images from public folder (local) and external domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'player.vimeo.com',
      },
    ],
    // WebP optimization for faster load times
    formats: ['image/webp', 'image/avif'],
  },
  // Compress output for faster delivery
  compress: true,
  // Power Next.js image optimization
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
