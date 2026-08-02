import type { MetadataRoute } from 'next'
import { absoluteUrl, site } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
    // Declares the canonical origin. Every other form (www, http) redirects
    // here at the platform level, not in application code.
    host: site.url,
  }
}
