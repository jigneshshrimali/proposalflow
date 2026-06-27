// next.config.ts

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable React strict mode for catching issues early
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        // Supabase storage — for avatar images (Phase 2+)
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

export default nextConfig
