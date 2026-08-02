'use client'

import { useEffect, useState } from 'react'

/**
 * Live clock in the footer.
 *
 * Renders nothing on the server and on first paint: the server's clock and the
 * visitor's differ by definition, so rendering a time would guarantee a
 * hydration mismatch. The reserved width keeps the footer from shifting when
 * the value appears (CLS).
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timeZone])

  return <span className="inline-block min-w-[8ch] text-fg tabular-nums">{time ?? '--:--:--'}</span>
}
