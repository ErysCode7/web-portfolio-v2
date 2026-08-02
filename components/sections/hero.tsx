import { activeHero } from '@/content/hero'
import type { HeroVariant } from '@/content/schema'
import { site } from '@/lib/site'

/**
 * The h1 here is the LCP element, which is why the hero is deliberately NOT
 * wrapped in a reveal: it must paint immediately, and nothing about it depends
 * on script. The whole section is static markup plus one CSS animation on the
 * availability dot.
 *
 * `variant` defaults to the one selected in content/hero.ts. The preview route
 * passes an explicit variant so both can be compared side by side; nothing else
 * should ever pass this prop.
 *
 * `headingLevel` exists only so the preview page can render two heroes without
 * emitting two h1s on one document. The live page always gets the h1.
 */
export function Hero({
  variant = activeHero,
  headingLevel = 'h1',
  anchorId = 'top',
}: {
  variant?: HeroVariant
  headingLevel?: 'h1' | 'h2'
  /** Parameterized so the preview route can render two heroes without
      emitting duplicate element ids. */
  anchorId?: string
}) {
  const Heading = headingLevel

  return (
    <header id={anchorId} className="relative flex min-h-[92svh] items-center pt-32 pb-24">
      {/* The single accent bloom. One composited pseudo-layer, no animation. */}
      <div
        aria-hidden="true"
        className="-z-10 -translate-x-1/2 pointer-events-none absolute top-[12%] left-1/2 aspect-2/1 w-[min(900px,90vw)] bg-[radial-gradient(ellipse_at_center,var(--color-accent-wash),transparent_68%)]"
      />

      <div className="flex w-full flex-col items-start gap-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono text-eyebrow text-fg-muted uppercase">
          <span className="relative mx-0.5 size-1.75 flex-none rounded-full bg-positive">
            <span className="absolute -inset-[3px] animate-ping rounded-full border border-positive" />
          </span>
          {site.availability}
        </p>

        <Heading className="max-w-[15ch] text-display">
          {/* Keyed by text, which the schema guarantees is unique per headline. */}
          {variant.headline.map((segment) => (
            <span key={segment.text} className={segment.muted ? 'text-fg-faint' : undefined}>
              {segment.text}
            </span>
          ))}
        </Heading>

        <p className="max-w-[48ch] text-fg-muted text-lead">{variant.lede}</p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-control bg-accent px-6 py-3.5 font-medium text-accent-ink text-sm transition duration-200 ease-standard active:translate-y-px"
          >
            See selected work
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
              className="size-3.5"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-control border border-hairline-strong px-6 py-3.5 font-medium text-fg text-sm transition duration-200 ease-standard hover:border-fg-faint hover:bg-accent-wash active:translate-y-px"
          >
            Get in touch
          </a>
        </div>

        <div className="flex w-full flex-wrap gap-x-6 gap-y-2 border-hairline border-t pt-6 font-mono text-eyebrow text-fg-muted uppercase">
          <span>
            {site.city}, {site.country}
          </span>
          <span>Remote · CET ± 3</span>
          <span>Design systems · Editors · Perf</span>
        </div>
      </div>
    </header>
  )
}
