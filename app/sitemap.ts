import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { absoluteUrl } from '@/lib/site'

/**
 * Generated from content, never hand-maintained.
 *
 * lastModified reads each record's `updatedAt` rather than `new Date()`.
 * A build timestamp claims every URL changed on every deploy, which is a lie
 * that trains crawlers to ignore the field.
 *
 * Playground experiments are deliberately absent: they link out instead of
 * having their own routes, and listing URLs that do not exist is the fastest
 * way to make a sitemap untrustworthy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl('/'),
      lastModified: mostRecent(projects.map((p) => p.updatedAt)),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      lastModified: new Date(project.updatedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ]
}

/** Newest content date; falls back to now only when there is no content at all. */
function mostRecent(dates: string[]): Date {
  const latest = [...dates].sort().at(-1)
  return latest ? new Date(latest) : new Date()
}
