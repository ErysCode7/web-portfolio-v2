import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * `cn` — conditional class composition with conflict resolution.
 *
 * Two jobs, and they are separate on purpose:
 *   clsx     flattens conditionals/arrays/objects into a class string
 *   twMerge  resolves conflicts within that string, last-one-wins
 *
 * The second half is what template literals cannot do. `${base} ${override}`
 * emits both classes, and which one actually applies is then decided by their
 * order *in the generated stylesheet*, not by their order in the attribute —
 * so a caller-supplied override wins or loses essentially at random. twMerge
 * drops the loser so the attribute reads the way it behaves.
 *
 * ---
 *
 * The `extendTailwindMerge` config below is NOT optional polish. tailwind-merge
 * ships a table of Tailwind's *default* scale names and knows nothing about the
 * `@theme` block in app/globals.css. Its `text-*` handling is where that turns
 * into a silent bug: anything it does not recognise as a font size falls through
 * to the text-COLOUR group, so out of the box
 *
 *     twMerge('text-eyebrow text-fg-muted')  ->  'text-fg-muted'
 *
 * The size is dropped, the element renders at body size, and nothing warns you.
 * `font-mono text-eyebrow text-fg-muted uppercase` is one of the most common
 * pairings in this codebase, so an unconfigured cn would quietly restyle the
 * hero, the tab group, and every section eyebrow.
 *
 * Registering the custom scales fixes that in both directions: sizes stop being
 * mistaken for colours, and same-group tokens (`rounded-control` vs
 * `rounded-card`) start deduping instead of both surviving.
 *
 * Colour tokens (`fg-muted`, `hairline-strong`, `accent-wash`, …) need no entry
 * — the colour groups accept any value, so they already resolve correctly.
 *
 * KEEP IN SYNC with the `@theme` block in app/globals.css. lib/utils.test.ts
 * fails if a token here has no matching CSS variable there, so adding a token to
 * one file and not the other cannot pass CI.
 *
 * ---
 *
 * WHERE TO USE IT — and where not to.
 *
 * In a server component this is free: the code runs at build time and never
 * reaches the browser. Use it anywhere in sections/ and composed/.
 *
 * In a 'use client' component it is NOT free. clsx + tailwind-merge is 5.5 kB
 * gzipped in the client bundle, measured, and the LHCI script budget is
 * 165 kB with only about 6 kB of headroom. Importing it into tab-group and
 * contact-form took the homepage to 168.4 kB and failed the gate; without them
 * it is 158.9 kB and passes.
 *
 * That trade is currently a bad one, because no component here accepts a
 * caller-supplied `className`. With nothing overriding anything there is no
 * conflict to resolve, and a template literal is not merely cheaper but exactly
 * as correct. Note the dropped-class bug above is one that tailwind-merge
 * *introduces*: a template literal never removes a class.
 *
 * So: template literals in components/interactive/ until something there
 * genuinely needs override merging — which is what adding shadcn ui/ primitives
 * would do, since those take a className prop by design. At that point the
 * 5.5 kB is unavoidable and the budget should be raised deliberately, with a
 * measurement, rather than discovered by a red CI run.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // --text-* : the type scale. `xs` and `sm` are redefined in @theme but keep
      // their stock names, so tailwind-merge already places them correctly.
      'font-size': [{ text: ['eyebrow', 'body', 'lead', 'h3', 'h2', 'h1', 'display'] }],
      // --radius-*
      rounded: [{ rounded: ['control', 'card', 'panel', 'frame'] }],
      // --ease-*
      ease: [{ ease: ['standard'] }],
      // --container-* generates the width utilities from one scale.
      'max-w': [{ 'max-w': ['measure', 'page'] }],
      w: [{ w: ['measure', 'page'] }],
      'min-w': [{ 'min-w': ['measure', 'page'] }],
    },
  },
})

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
