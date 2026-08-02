import { z } from 'zod'

/**
 * Content schemas. Every content type in the app is inferred from here — there
 * is no hand-written interface running in parallel that could drift.
 *
 * These parse at module load, so malformed content fails `next build` rather
 * than rendering a blank section in production. That is deliberately stronger
 * than a unit test: it cannot be skipped.
 */

const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be kebab-case')

/** ISO date (YYYY-MM-DD). Feeds sitemap lastModified, so it must be real. */
const isoDate = z.iso.date()

export const projectSchema = z.object({
  slug,
  /** Small mono label above the title, e.g. "Design system · Tessellate". */
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  /** Two sentences: problem → approach. */
  summary: z.string().min(1),
  /** One sentence, leads with the number. */
  result: z.string().min(1),
  tech: z.array(z.string().min(1)).min(1).max(8),
  links: z.array(z.object({ label: z.string().min(1), href: z.url() })).max(3),
  /** Drives sitemap lastModified. Not `new Date()` — that lies to crawlers. */
  updatedAt: isoDate,
  featured: z.boolean().default(false),
})

export const roleSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  discipline: z.string().min(1),
  location: z.string().min(1),
  start: z.string().min(1),
  /** `null` means current — rendered as "Present" and marks the timeline dot. */
  end: z.string().nullable(),
  /** Outcomes with numbers. Not responsibilities. */
  highlights: z.array(z.string().min(1)).min(1).max(4),
})

export const skillGroupSchema = z.object({
  /** Grouped by problem domain, never rated out of five. */
  domain: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
})

export const testimonialSchema = z.object({
  quote: z.string().min(1),
  name: z.string().min(1),
  title: z.string().min(1),
})

export const experimentSchema = z.object({
  /** Stable key only. Experiments have no detail route — see `href`. */
  slug,
  kind: z.string().min(1),
  year: z.number().int().min(2000).max(2100),
  title: z.string().min(1),
  blurb: z.string().min(1),
  /**
   * Where the tile points, if anywhere. Experiments link out rather than
   * getting their own route: a /playground/[slug] page with two paragraphs
   * behind it is an empty route in the sitemap, which is worse than no route.
   */
  href: z.url().optional(),
  /** Emphasis in the masonry grid. At most one 'tall' and one 'wide'. */
  span: z.enum(['default', 'tall', 'wide']).default('default'),
})

/**
 * A hero headline as typed segments rather than a string with markup in it.
 * `muted` renders that run in --fg-faint, which is how the emphasis in
 * "hold up *after* the demo" works without embedding JSX in content.
 */
export const heroVariantSchema = z.object({
  id: z.enum(['a', 'b']),
  /** Shown only in the preview route, to label what you are looking at. */
  label: z.string().min(1),
  rationale: z.string().min(1),
  headline: z
    .array(z.object({ text: z.string().min(1), muted: z.boolean().default(false) }))
    .min(1)
    // Segment text is the React key. Enforcing uniqueness here means the key is
    // provably stable rather than relying on an array index, and a headline that
    // would break it fails the build instead of rendering subtly wrong.
    .refine(
      (segments) => new Set(segments.map((s) => s.text)).size === segments.length,
      'headline segments must be unique — the text is used as the render key',
    ),
  lede: z.string().min(1),
})

export type HeroVariant = z.infer<typeof heroVariantSchema>
export type Project = z.infer<typeof projectSchema>
export type Role = z.infer<typeof roleSchema>
export type SkillGroup = z.infer<typeof skillGroupSchema>
export type Testimonial = z.infer<typeof testimonialSchema>
export type Experiment = z.infer<typeof experimentSchema>

/**
 * Parse-at-import helper. Usage:
 *   export const projects = defineContent(projectSchema, [ ... ])
 * A bad record throws during the build, naming the file and the field.
 */
export function defineContent<T extends z.ZodType>(schema: T, items: unknown[]): z.infer<T>[] {
  return items.map((item) => schema.parse(item))
}
