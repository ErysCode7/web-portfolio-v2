'use client'

import { ThemeProvider as NextThemeProvider } from 'next-themes'
import type { ReactNode } from 'react'

/**
 * One of the few client leaves in the app. It accepts server-rendered children
 * and renders them untouched — it wraps the tree, it does not own it, so the
 * 'use client' boundary does not climb.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      // Matches the [data-theme] custom variant in globals.css.
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem
      // The color-scheme style is already handled by the palette; letting
      // next-themes also write it causes a flash on first paint.
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  )
}
