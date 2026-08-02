import { type HeroVariant, heroVariantSchema } from '@/content/schema'
import { site } from '@/lib/site'

/**
 * Two hero headlines to choose between. Compare them side by side at
 * /preview/hero, then flip ACTIVE_HERO below and rebuild.
 *
 * This is a constant, not a query parameter or a cookie, and that is deliberate:
 * reading searchParams in app/page.tsx would opt the homepage out of static
 * prerendering, trading the entire TTFB budget for a toggle only you will ever
 * use. One line plus a rebuild costs nothing and keeps / static.
 *
 * A note on "A/B testing": a portfolio does not get enough traffic for a split
 * test to reach significance — distinguishing a real difference from noise
 * needs thousands of sessions per arm. Treat this as a way to look at both on
 * real devices and decide, not as an experiment.
 */
const defineVariant = (input: unknown): HeroVariant => heroVariantSchema.parse(input)

const a = defineVariant({
  id: 'a',
  label: 'A · Name as headline',
  rationale:
    'Direct and conventional; reads as an identity card. The cost is that the name already appears in the nav, the tab title, the OG card and the Person JSON-LD, so the h1 becomes a fourth copy and tells a visitor nothing they cannot already see.',
  headline: [{ text: site.name }, { text: ` — ${site.role}`, muted: true }],
  lede: site.description,
})

const b = defineVariant({
  id: 'b',
  label: 'B · Positioning statement',
  rationale:
    'Spends the h1 on a claim rather than a label. Better for search, because the h1 stops restating the title tag, and better for a skimming hiring manager, who learns something in the first line. The cost is that someone who arrived looking for a specific person has to glance at the nav to confirm they are in the right place.',
  headline: [
    { text: 'I build interfaces that hold up ' },
    { text: 'after', muted: true },
    { text: ' the demo.' },
  ],
  lede: site.description,
})

/** Display order in the preview route. */
export const heroVariants = [a, b]

/**
 * Keyed by id rather than indexed off the array: with noUncheckedIndexedAccess
 * on, `heroVariants[0]` is `HeroVariant | undefined`, which would push a
 * non-null assertion into the component for no reason. A record with literal
 * keys is total, so `activeHero` is provably defined.
 */
const BY_ID = { a, b } as const

/** Flip to 'a' and rebuild to switch the live hero. */
const ACTIVE_HERO: keyof typeof BY_ID = 'a'

export const activeHero = BY_ID[ACTIVE_HERO]
