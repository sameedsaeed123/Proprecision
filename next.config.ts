import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  outputFileTracingIncludes: { '/api/**/*': ['./public/logo-white.png'] },
}

export default nextConfig
