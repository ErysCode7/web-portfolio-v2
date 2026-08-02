/**
 * The single source of truth for site-wide facts.
 *
 * Metadata, JSON-LD, the sitemap, robots.txt, the manifest, the OG image
 * template and the footer all read from here. If you find yourself typing the
 * domain, the name, or a social URL into any other file, stop — it belongs here.
 *
 * This file is imported by client components, so it must never contain secrets.
 * Deploy-shaped values and secrets belong in lib/env.ts (not yet created — see
 * open question #4: the contact form backend decides whether this repo has any).
 */

/**
 * Canonical origin. Every other form (www, http, trailing slash) redirects here.
 *
 * TODO(owner): replace with the real domain. This one value propagates to
 * metadataBase, canonical URLs, the sitemap, robots.txt, JSON-LD `url` and
 * `sameAs`, and the OG image absolute URL.
 */
const url = 'https://example.com' as const

export const site = {
  url,

  /**
   * TODO(owner): "Kit Farrow" is a PLACEHOLDER PERSONA carried over from the
   * design prototype, and so is every project, role, and testimonial in
   * content/. None of it describes a real person. Replace all of it before this
   * site is public — a portfolio under your name asserting invented employment
   * history is a different kind of problem than a styling bug.
   *
   * Used as the SERP/tab brand and as JSON-LD Person.name.
   */
  name: 'Kit Farrow',

  /** One line, not a job title. Appears in the default <title> and the OG card. */
  role: 'Frontend Engineer',

  /** Hero availability pill. Set to null when not looking. */
  availability: 'Open to senior roles — Q4 2026',

  /**
   * Default meta description. Under ~155 characters or Google truncates it.
   * Written as a sentence a person would say, not a keyword list.
   */
  description:
    'Senior frontend engineer building fast, accessible interfaces — design systems, editors, and data-dense tools that people use all day.',

  locale: 'en_US',
  language: 'en',

  /** Drives the live clock in the footer and the Person address. */
  timeZone: 'Europe/Berlin',
  city: 'Berlin',
  country: 'DE',

  /** Feeds JSON-LD Person.sameAs and the contact icon row. Order is display order. */
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    { label: 'Mastodon', href: 'https://mastodon.social/@your-handle' },
  ],

  email: 'you@example.com',

  /** JSON-LD Person.knowsAbout. Keep it honest and short; this is not a keyword field. */
  knowsAbout: [
    'Frontend engineering',
    'Design systems',
    'Web accessibility',
    'Web performance',
    'TypeScript',
    'React',
  ],

  /** X/Twitter handle for the `twitter:creator` tag. Omit the key entirely if unused. */
  twitterCreator: '@your-handle',
} as const

export type Site = typeof site

/** Absolute URL from a root-relative path. Never hand-concatenate the origin. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, site.url).toString()
}
