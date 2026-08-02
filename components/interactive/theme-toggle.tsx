'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

/**
 * The resolved theme is unknowable during SSR, so the icon is only rendered
 * after mount. The button itself renders immediately at its final size, which
 * keeps the nav from reflowing (CLS) while the icon settles.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={mounted ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Switch theme'}
      className="grid size-9 place-items-center rounded-control border border-hairline text-fg-muted transition duration-200 ease-standard hover:-translate-y-0.5 hover:border-hairline-strong hover:text-fg"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
        {mounted && isDark ? (
          <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </g>
        ) : (
          <path
            d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  )
}
