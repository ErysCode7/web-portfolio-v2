import type { Thing, WithContext } from 'schema-dts'

/**
 * Next's Metadata API has no JSON-LD support; this is the documented pattern.
 * It does not need to live in <head> — anywhere in the body is valid.
 *
 * Server component: the JSON is serialized at build time and ships as static
 * markup, costing zero client JavaScript.
 */
export function JsonLd({ data }: { data: WithContext<Thing> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: only way to emit a JSON-LD script body; input is our own typed build-time data, never user input
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
