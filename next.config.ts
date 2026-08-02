import bundleAnalyzer from '@next/bundle-analyzer'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    // REQUIRED for TypeScript 7. TS 7.0 ships without a stable programmatic
    // compiler API (that lands in 7.1), and Next's default backend loads
    // TypeScript as a JS module to read tsconfig paths. Without this flag,
    // `next build` reports TypeScript as *missing* despite it being installed.
    // This shells out to the real `tsc` binary instead.
    // Revisit when TS 7.1 restores the API — see the ts-api-watch Renovate label.
    useTypeScriptCli: true,
  },

  images: {
    // AVIF first: slower to encode, ~25% smaller. For a handful of build-time
    // static images that is a one-time build cost for a permanent payload win.
    formats: ['image/avif', 'image/webp'],
  },

  // Next 16 defaults worth knowing (not overridden — documented here so nobody
  // "fixes" them later): images.qualities is [75], images.minimumCacheTTL is
  // 4 hours, and images.imageSizes no longer includes 16.

  // No headers() block. Next already serves /_next/static as
  // `immutable, max-age=31536000`; restating a platform default only creates
  // something that can drift out of sync with the platform.
}

export default bundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })(nextConfig)
