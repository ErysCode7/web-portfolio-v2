import SocialLinks from '@/components/composed/social-links'
import LocalTime from '@/components/interactive/local-time'
import { site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="border-hairline border-t">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-6 pt-12 pb-16 text-fg-muted md:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-eyebrow uppercase">
              {site.name} — {site.role}
            </p>
            <p className="flex flex-wrap items-baseline gap-x-2 font-mono text-eyebrow uppercase">
              <span>{site.city}</span>
              <LocalTime timeZone={site.timeZone} />
            </p>
            <div className="-ml-1.5 mt-2">
              <SocialLinks size="sm" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
