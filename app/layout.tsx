import type { Viewport } from 'next'
import { Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { ThemeProvider } from '@/components/interactive/theme-provider'
import { JsonLd } from '@/components/json-ld'
import { buildProfilePage } from '@/lib/json-ld'
import { rootMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'
import './globals.css'

/**
 * Exactly one font file ships to the browser: Inter variable, latin subset.
 * next/font self-hosts it at build (no runtime request to Google) and generates
 * a metric-matched fallback with size-adjust, which is what makes
 * `display: swap` safe for CLS — the swap cannot move anything.
 *
 * `optional` was rejected: it would mean some first-time visitors never see
 * Inter at all, and the type is the design.
 *
 * There is no second font. The mono stack in globals.css is system-only.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = rootMetadata

export const viewport: Viewport = {
  // Matches --bg per theme so browser chrome does not flash a different colour
  // than the page during load.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBFBFD' },
    { media: '(prefers-color-scheme: dark)', color: '#08090A' },
  ],
  colorScheme: 'dark light',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={site.language}
      className={inter.variable}
      // Next 16 removed the automatic suppression of smooth scrolling during
      // route changes. This attribute is the documented opt-in; without it,
      // navigation animate-scrolls and reads as broken.
      data-scroll-behavior="smooth"
      // next-themes writes data-theme before paint; without this, React logs a
      // hydration mismatch for the attribute it just set.
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only rounded-control bg-elevated px-4 py-3 font-mono text-eyebrow uppercase focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-hairline-strong"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>

        {/* ProfilePage wraps Person — the one schema here with a real payoff,
            since Person is the entity a knowledge panel can attach to. */}
        <JsonLd data={buildProfilePage()} />
      </body>
    </html>
  )
}
