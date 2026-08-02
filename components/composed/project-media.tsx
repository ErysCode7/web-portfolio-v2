/**
 * Three distinct compositions, not three copies of one card. Each abstracts
 * what its project actually does — a token ramp, a latency curve, an offline
 * editor — so the media carries information rather than decorating the slot.
 *
 * All CSS and inline SVG: no images, no video, zero bytes of media on the
 * critical path. The brief's "media in a rounded frame" is satisfied without
 * spending the image budget on a screenshot nobody can read at card size.
 */
export function ProjectMedia({ slug }: { slug: string }) {
  return (
    <div className="rounded-panel border border-hairline bg-surface p-2 shadow-[0_1px_2px_rgb(0_0_0/0.4),0_8px_32px_rgb(0_0_0/0.24)] transition duration-200 ease-standard hover:-translate-y-0.5 hover:border-hairline-strong">
      <div className="relative flex aspect-16/11 flex-col gap-4 overflow-hidden rounded-card bg-elevated p-6 shadow-[inset_0_1px_0_var(--color-inner-highlight)]">
        {slug === 'ledger' ? <TokenRamp /> : null}
        {slug === 'shift-grid' ? <LatencyChart /> : null}
        {slug === 'fieldnote' ? <OfflineEditor /> : null}
      </div>
    </div>
  )
}

function TokenRamp() {
  const swatches = ['#08090A', '#101113', '#17181B', '#2A2B30', '#6E6E76', 'var(--color-accent)']
  const bars = [
    'w-[82%] h-3 opacity-30',
    'w-[64%] h-[9px] opacity-[0.22]',
    'w-[92%] h-1.5 opacity-[0.14]',
    'w-[74%] h-1.5 opacity-[0.14]',
  ]

  return (
    <>
      <p className="font-mono text-eyebrow text-fg-faint uppercase">tokens / color</p>
      <div className="grid grid-cols-6 gap-1.5">
        {swatches.map((color) => (
          <span
            key={color}
            style={{ background: color }}
            className="aspect-square rounded-md border border-hairline"
          />
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-1.5">
        {bars.map((bar) => (
          <span key={bar} className={`block rounded-sm bg-fg ${bar}`} />
        ))}
      </div>
    </>
  )
}

function LatencyChart() {
  return (
    <>
      <p className="font-mono text-eyebrow text-fg-faint uppercase">interaction latency · ms</p>
      <div className="flex flex-1 flex-col gap-2">
        <svg
          viewBox="0 0 320 150"
          preserveAspectRatio="none"
          role="presentation"
          className="h-full w-full flex-1"
        >
          <g stroke="currentColor" opacity="0.1" strokeWidth="1">
            <line x1="0" y1="37" x2="320" y2="37" />
            <line x1="0" y1="75" x2="320" y2="75" />
            <line x1="0" y1="113" x2="320" y2="113" />
          </g>
          <path
            d="M0,26 L40,34 L80,22 L120,48 L160,96 L200,118 L240,126 L280,132 L320,134 L320,150 L0,150 Z"
            fill="var(--color-accent)"
            opacity="0.1"
          />
          <path
            d="M0,26 L40,34 L80,22 L120,48 L160,96 L200,118 L240,126 L280,132 L320,134"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Emphasized endpoint — the point of the chart is where it ends up. */}
          <circle cx="316" cy="134" r="3.5" fill="var(--color-accent)" />
        </svg>
        <div className="flex justify-between font-mono text-eyebrow text-fg-faint uppercase tabular-nums">
          <span>Before · 300</span>
          <span>After · 14</span>
        </div>
      </div>
    </>
  )
}

function OfflineEditor() {
  const lines = [
    { w: '38%', accent: true },
    { w: '72%', accent: false },
    { w: '56%', accent: false },
    { w: '28%', accent: true },
    { w: '64%', accent: false },
    { w: '44%', accent: false },
  ]

  return (
    <>
      <div className="flex flex-col gap-2.5 font-mono text-eyebrow">
        {lines.map((line, index) => (
          <div key={line.w} className="flex items-center gap-3">
            <span className="w-3.5 flex-none text-right text-fg-faint tabular-nums">
              {index + 1}
            </span>
            <span
              style={{ width: line.w }}
              className={`block h-[7px] rounded-sm ${
                line.accent ? 'bg-accent opacity-50' : 'bg-fg opacity-[0.16]'
              }`}
            />
          </div>
        ))}
      </div>
      <p className="mt-auto font-mono text-eyebrow text-fg-muted uppercase">
        Offline · 12 edits queued
      </p>
    </>
  )
}
