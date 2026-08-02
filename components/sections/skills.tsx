import { SectionHead } from '@/components/composed/section-head'
import { skillGroups } from '@/content/skills'

/**
 * A description list, because that is what this is: a term and its items.
 * Hairline-separated rows rather than a card grid — no logo soup, no progress
 * bars, nothing rated out of five.
 */
export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="py-24 md:py-32">
      <SectionHead
        eyebrow="Capabilities"
        title="What I actually reach for."
        id="skills-title"
        lede="Grouped by the problem, not by logo. Everything here is something I have shipped and maintained in production, not something I read about once."
      />

      <dl className="reveal-group m-0">
        {skillGroups.map((group) => (
          <div
            key={group.domain}
            className="grid items-baseline gap-3 border-hairline border-t py-6 last:border-b md:grid-cols-[220px_1fr] md:gap-12 md:py-8"
          >
            <dt className="font-mono text-eyebrow text-fg-muted uppercase">{group.domain}</dt>
            <dd className="m-0 flex flex-wrap gap-x-4 gap-y-2">
              {group.items.map((item, index) => (
                <span key={item} className="text-fg text-sm">
                  {item}
                  {index < group.items.length - 1 ? (
                    <span aria-hidden="true" className="ml-4 text-fg-faint">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
