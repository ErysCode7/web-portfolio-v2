import type { ReactNode } from 'react'

/**
 * Every section header. The `id` is what the section's own aria-labelledby
 * points at, so a section physically cannot ship without an accessible name.
 */
export function SectionHead({
  eyebrow,
  title,
  id,
  lede,
}: {
  eyebrow: string
  title: string
  id: string
  lede?: ReactNode
}) {
  return (
    <div className="reveal mb-16 flex flex-col gap-4 border-hairline border-b pb-12">
      <p className="font-medium font-mono text-eyebrow text-fg-muted uppercase">{eyebrow}</p>
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {lede ? <p className="max-w-[56ch] text-body text-fg-muted">{lede}</p> : null}
    </div>
  )
}
