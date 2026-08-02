import { LocalTime } from '@/components/interactive/local-time'
import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-hairline border-t">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-6 pt-12 pb-16 text-fg-muted md:flex-row md:items-end md:justify-between md:px-12">
        <div>
          <p className="font-mono text-eyebrow uppercase">
            {site.name} — {site.role}
          </p>
          <p className="mt-2 font-mono text-eyebrow uppercase">
            {site.city} <LocalTime timeZone={site.timeZone} /> CET
          </p>
        </div>

        {/* Colophon states what actually ships, including the deliberate
            absence of a mono webfont. */}
        <p className="max-w-[44ch] text-fg-muted text-xs leading-relaxed">
          Set in Inter, self-hosted as a single variable file. Monospace is the system stack and
          ships zero bytes. Built with Next.js and Tailwind, typed by the native TypeScript
          compiler, linted and formatted by Biome.
        </p>
      </div>
    </footer>
  )
}
