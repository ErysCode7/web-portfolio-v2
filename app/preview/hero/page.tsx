import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero } from '@/components/sections/hero'
import { activeHero, heroVariants } from '@/content/hero'

/**
 * Side-by-side comparison of the hero headline variants.
 *
 * noindex/nofollow, and absent from app/sitemap.ts — it is a working tool, not
 * a page. It is still built and deployed rather than gated to development,
 * because the point of comparing headlines is to do it on a real phone via a
 * Vercel preview URL, which a dev-only route would prevent.
 */
export const metadata: Metadata = {
  title: 'Hero variants',
  robots: { index: false, follow: false },
}

export default function HeroPreviewPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-page px-6 py-24 md:px-12">
      <header className="flex flex-col gap-4 border-hairline border-b pb-12">
        <p className="font-medium font-mono text-eyebrow text-fg-muted uppercase">Internal</p>
        <h1 className="text-h1">Hero headline — A / B</h1>
        <p className="max-w-measure text-body text-fg-muted">
          Both variants rendered full size, in order. Scroll between them, then set{' '}
          <code className="font-mono text-fg text-xs">ACTIVE_HERO</code> in{' '}
          <code className="font-mono text-fg text-xs">content/hero.ts</code> and rebuild.
        </p>
        <p className="max-w-measure text-fg-faint text-xs">
          Currently live: <strong className="text-fg">{activeHero.label}</strong>. This page is
          noindexed and is not in the sitemap.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex w-fit items-center gap-1.5 border-hairline-strong border-b pb-1 font-mono text-eyebrow text-fg uppercase transition-colors duration-200 ease-standard hover:border-accent hover:text-accent"
        >
          Back to the site
        </Link>
      </header>

      {heroVariants.map((variant) => (
        <section
          key={variant.id}
          aria-labelledby={`variant-${variant.id}`}
          className="border-hairline border-b py-16 last:border-b-0"
        >
          <div className="mb-8 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={`variant-${variant.id}`} className="text-h3">
                {variant.label}
              </h2>
              {variant.id === activeHero.id ? (
                <span className="rounded-md border border-accent bg-accent-wash px-2 py-1 font-mono text-eyebrow text-accent uppercase">
                  Live
                </span>
              ) : null}
            </div>
            <p className="max-w-measure text-fg-muted text-sm">{variant.rationale}</p>
          </div>

          {/* headingLevel="h2" so two heroes on one document do not emit two
              h1s — the comparison must not itself break the outline it is
              helping you choose. */}
          <div className="overflow-hidden rounded-panel border border-hairline bg-bg px-6 md:px-12">
            <Hero variant={variant} headingLevel="h2" anchorId={`hero-${variant.id}`} />
          </div>
        </section>
      ))}
    </main>
  )
}
