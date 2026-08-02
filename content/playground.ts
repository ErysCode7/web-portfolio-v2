import { defineContent, experimentSchema } from '@/content/schema'

/**
 * Playground experiments.
 *
 * Empty deliberately: shipping empty routes into a sitemap is worse than not
 * having them, so /playground/[slug] does not exist until there is real content
 * to put behind it (open question #7).
 */
export const experiments = defineContent(experimentSchema, [])
