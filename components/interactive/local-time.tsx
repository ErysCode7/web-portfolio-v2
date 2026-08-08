'use client'

import { useEffect, useState } from 'react'

/**
 * Live clock for the footer.
 *
 * Renders a placeholder on the server and on first paint: the server's clock and
 * the visitor's differ by definition, so rendering a real time would guarantee a
 * hydration mismatch. The reserved width keeps the footer from shifting when the
 * value arrives (CLS).
 *
 * The locale is pinned rather than left to the visitor: an explicit tag keeps the
 * digits Latin and the width predictable, which is what `min-w-[8ch]` assumes.
 * It is a formatting language tag, not the clock's location — the location is
 * the `timeZone` prop. `hour12: false` is what actually forces 24-hour output,
 * so the region subtag is cosmetic; it matches site.timeZone only so the two
 * read consistently. Note that `''` is NOT a valid language tag — it throws a
 * RangeError, same as a bad time zone does.
 *
 * The zone abbreviation is derived, never typed. A hardcoded label is wrong the
 * moment the city changes, and wrong half the year anywhere observing DST:
 * Europe/Berlin is CET in January and CEST in August. `timeZoneName: 'short'`
 * tracks both automatically.
 */

type LocalTimeProps = {
  timeZone: string
}

export default function LocalTime({ timeZone }: Readonly<LocalTimeProps>) {
  const [now, setNow] = useState<{ time: string; zone: string } | null>(null)

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-PH', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
      timeZoneName: 'short',
    })

    const tick = () => {
      const parts = format.formatToParts(new Date())
      const at = (type: Intl.DateTimeFormatPartTypes) =>
        parts.find((part) => part.type === type)?.value ?? ''

      setNow({ time: `${at('hour')}:${at('minute')}:${at('second')}`, zone: at('timeZoneName') })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timeZone])

  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span className="inline-block min-w-[8ch] text-fg tabular-nums">
        {now?.time ?? '--:--:--'}
      </span>
      <span className="text-fg-faint">{now?.zone ?? ''}</span>
    </span>
  )
}
