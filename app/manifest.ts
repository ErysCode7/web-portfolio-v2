import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

/**
 * One vector icon, not a fourteen-file favicon package. `sizes: 'any'` on an
 * SVG covers every launcher size from one asset.
 *
 * TODO(owner): add a 512x512 raster at public/icon-512.png with
 * `purpose: 'maskable'` before shipping — Android adaptive icons crop a
 * non-maskable icon into a circle, which clips the mark. Everything else in a
 * typical favicon package (browserconfig.xml, msapplication-*, eight
 * apple-touch sizes, Safari mask-icon) targets browsers outside this
 * project's support matrix and is deliberately omitted.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#08090A',
    theme_color: '#08090A',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
