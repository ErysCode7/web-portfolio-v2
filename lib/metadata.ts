import type { Metadata } from 'next'
import { absoluteUrl, site } from '@/lib/site'

/**
 * Metadata construction. Routes call `buildMetadata()` and never touch the
 * `Metadata` type directly, so the inheritance rules live in exactly one place.
 *
 * Title template: `%s — Name`.
 *   SERPs truncate around 60 characters and a browser tab shows roughly 20.
 *   Putting the unique part first makes both scannable. `Name | %s` spends the
 *   visible tab prefix on the same characters on every page, and appending
 *   "Portfolio" is padding that eats the truncation budget.
 */

type BuildMetadataInput = {
  title: string
  description?: string
  /** Root-relative, e.g. `/projects/ledger`. Resolved against metadataBase. */
  path: string
  /** `article` for project and playground detail routes; `website` elsewhere. */
  type?: 'website' | 'article'
  /** Route-specific OG image. Omit to inherit the parent's generated image. */
  image?: { url: string; alt: string }
}

export const rootMetadata: Metadata = {
  // Without metadataBase, every relative OG image URL silently resolves to
  // localhost in production. This single line is the most load-bearing in the file.
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,

  // No `keywords`. It has been a dead ranking signal since roughly 2009;
  // including it is cargo cult.

  alternates: { canonical: '/' },

  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    locale: site.locale,
  },

  twitter: {
    // X falls back to og:* for title/description/image, so strictly only `card`
    // and `creator` must exist here. The rest is duplicated because LinkedIn and
    // Slack parsers disagree about which tags they honour.
    card: 'summary_large_image',
    creator: site.twitterCreator,
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // The one directive here that visibly changes the SERP entry.
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  formatDetection: { telephone: false },
}

/**
 * Build route metadata as a delta on the root. Only keys that actually differ
 * are returned — `exactOptionalPropertyTypes` is what forces omission rather
 * than `key: undefined`, which would blank the inherited value instead of
 * falling through to it.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  image,
}: BuildMetadataInput): Metadata {
  const resolvedDescription = description ?? site.description

  return {
    title,
    description: resolvedDescription,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: absoluteUrl(path),
      title,
      description: resolvedDescription,
      siteName: site.name,
      locale: site.locale,
      ...(image ? { images: [{ url: image.url, alt: image.alt }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: resolvedDescription,
      ...(image ? { images: [image.url] } : {}),
    },
  }
}
