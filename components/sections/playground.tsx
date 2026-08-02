import { SectionHead } from '@/components/composed/section-head'
import { TabGroup } from '@/components/interactive/tab-group'
import { experiments } from '@/content/playground'
import { testimonials } from '@/content/testimonials'

const SPAN = {
  default: '',
  tall: 'lg:row-span-2 justify-between',
  wide: 'lg:col-span-2',
} as const

export function Playground() {
  return (
    <section id="playground" aria-labelledby="playground-title" className="py-24 md:py-32">
      <SectionHead
        eyebrow="Everything else"
        title="Side experiments and second opinions."
        id="playground-title"
      />

      {/* Panels are server-rendered and passed in as children — TabGroup only
          decides which subtree is visible, it never owns the content. */}
      <TabGroup
        label="Playground and testimonials"
        tabs={[
          { id: 'playground', label: 'Playground', panel: <Experiments /> },
          { id: 'testimonials', label: 'Testimonials', panel: <Quotes /> },
        ]}
      />
    </section>
  )
}

function Experiments() {
  return (
    <ul className="reveal-group grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {experiments.map((item) => {
        const inner = (
          <>
            <div>
              <p className="mb-2 font-mono text-eyebrow text-fg-faint uppercase">
                {item.kind} · {item.year}
              </p>
              <h3 className="mb-2 text-body tracking-[-0.015em]">{item.title}</h3>
              <p className="text-fg-muted text-xs">{item.blurb}</p>
            </div>
            {item.href ? (
              <p className="mt-4 font-mono text-eyebrow text-fg-faint uppercase">Read →</p>
            ) : null}
          </>
        )

        const classes = `flex h-full flex-col gap-2 rounded-card border border-hairline bg-surface p-6 ${SPAN[item.span]}`

        return (
          <li key={item.slug} className={SPAN[item.span]}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`${classes} transition duration-200 ease-standard hover:-translate-y-0.5 hover:border-hairline-strong`}
              >
                {inner}
              </a>
            ) : (
              <div className={classes}>{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Quotes() {
  return (
    <div className="reveal-group grid gap-6 lg:grid-cols-2">
      {testimonials.map((item) => (
        <figure
          key={item.name}
          className="m-0 flex flex-col gap-6 rounded-panel border border-hairline bg-surface p-8"
        >
          {/* Quote first, attribution muted. No avatars — a stock headshot next
              to a quote reads as decoration and undermines the quote. */}
          <blockquote className="m-0 max-w-[40ch] text-fg text-lead leading-snug">
            {item.quote}
          </blockquote>
          <figcaption className="mt-auto text-fg-muted text-xs">
            <span className="block font-medium text-fg">{item.name}</span>
            {item.title}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
