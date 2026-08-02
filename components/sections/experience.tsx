import { SectionHead } from '@/components/composed/section-head'
import { roles } from '@/content/experience'

export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="py-24 md:py-32">
      <SectionHead
        eyebrow="Experience"
        title={`${roles.length} roles, twelve years.`}
        id="experience-title"
      />

      {/* The rail is a border on the container, not a pseudo-element on each
          item — one line that cannot get out of step with the dots. */}
      <div className="reveal-group relative border-hairline border-l pl-6 md:pl-8">
        {roles.map((role) => {
          const current = role.end === null
          return (
            <article key={`${role.company}-${role.start}`} className="relative pb-16 last:pb-0">
              <span
                aria-hidden="true"
                className={`-left-[calc(1.5rem+4px)] md:-left-[calc(2rem+4px)] absolute top-2 size-1.75 rounded-full border ${
                  current ? 'border-accent bg-accent' : 'border-hairline-strong bg-bg'
                }`}
              />

              <div className="mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-lead">{role.title}</h3>
                <span className="font-mono text-eyebrow text-fg-faint uppercase tabular-nums">
                  {role.start} — {role.end ?? 'Present'}
                </span>
              </div>

              <p className="mb-4 text-fg-muted text-sm">
                {role.company} · {role.discipline} · {role.location}
              </p>

              <ul className="flex max-w-measure flex-col gap-3">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative pl-6 text-fg-muted text-sm leading-relaxed before:absolute before:top-[0.7em] before:left-0.5 before:h-px before:w-2 before:bg-fg-faint before:content-['']"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
