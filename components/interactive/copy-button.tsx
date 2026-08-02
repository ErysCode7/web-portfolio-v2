'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Props = { value: string; label?: string }

/**
 * Oversized click-to-copy email. Announces the result to screen readers via a
 * live region — a purely visual "Copied" state is invisible to the people most
 * likely to be using the keyboard to reach it.
 */
export function CopyButton({ value, label = 'Click to copy' }: Props) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard API is unavailable over plain http and in some embedded
      // webviews. Failing silently would leave the user thinking it worked.
      window.prompt('Copy this address:', value)
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }, [value])

  return (
    <>
      <button
        type="button"
        onClick={copy}
        data-copied={copied || undefined}
        className="group inline-flex flex-wrap items-baseline gap-4 text-left font-semibold text-[clamp(1.75rem,5.2vw,3.25rem)] leading-[1.1] tracking-[-0.032em] text-fg transition-colors duration-200 ease-standard [overflow-wrap:anywhere] hover:text-accent"
      >
        {value}
        <span
          aria-hidden="true"
          className="translate-y-1 font-medium font-mono text-eyebrow text-fg-faint uppercase opacity-0 transition duration-200 ease-standard group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-data-[copied]:translate-y-0 group-data-[copied]:text-positive group-data-[copied]:opacity-100"
        >
          {copied ? 'Copied' : label}
        </span>
      </button>
      <p role="status" aria-live="polite" className="sr-only">
        {copied ? `${value} copied to clipboard` : ''}
      </p>
    </>
  )
}
