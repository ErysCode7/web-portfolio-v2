import { defineContent, roleSchema } from '@/content/schema'

/**
 * Newest first — the array order is the render order, so there is no sort to
 * get wrong. Highlights are outcomes with numbers, never responsibilities.
 *
 * TODO(owner): placeholder content.
 */
export const roles = defineContent(roleSchema, [
  {
    title: 'Staff Frontend Engineer',
    company: 'Tessellate',
    discipline: 'Collaborative diagramming',
    location: 'Berlin',
    start: '2023',
    end: null,
    highlights: [
      'Rebuilt the canvas renderer around a dirty-rect compositor — p95 frame time fell from 41ms to 9ms on 5,000-node documents.',
      'Led the migration of 190 components onto a single token layer, cutting CSS payload 38% and removing 2,400 lines of one-off overrides.',
      'Wrote the multiplayer conflict-resolution layer on Yjs; zero data-loss incidents across 18 months and 40k daily sessions.',
    ],
  },
  {
    title: 'Senior Frontend Engineer',
    company: 'Cadence Health',
    discipline: 'Clinical operations',
    location: 'Remote',
    start: '2020',
    end: '2023',
    highlights: [
      'Owned the scheduling console used by 1,100 clinicians; virtualized the shift grid and took interaction latency from 300ms to under 16ms.',
      'Took the product from 29 to 0 blocking WCAG AA violations ahead of a public-sector procurement, then kept it there with CI axe checks.',
      'Mentored four engineers into independent feature ownership; two now lead their own squads.',
    ],
  },
  {
    title: 'Frontend Engineer',
    company: 'Northbound',
    discipline: 'Developer tooling',
    location: 'Amsterdam',
    start: '2017',
    end: '2020',
    highlights: [
      'Shipped the first version of the docs platform; time-to-first-successful-API-call dropped from 22 to 6 minutes.',
      'Introduced bundle budgets and a size-diff bot — held the marketing site under 90KB JS for three years running.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Harbor & Field',
    discipline: 'Digital agency',
    location: 'Rotterdam',
    start: '2014',
    end: '2017',
    highlights: [
      'Delivered 30+ client builds across e-commerce and editorial, most from a static Figma file and a two-week runway.',
      "Built the studio's shared component starter, which cut project setup from three days to an afternoon.",
    ],
  },
])
