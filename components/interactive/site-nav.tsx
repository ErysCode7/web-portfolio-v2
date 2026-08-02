'use client'

import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/interactive/theme-toggle'

type Props = { mark: string; markSuffix: string; links: { href: string; label: string }[] }

/**
 * The only reason this is a client component is the hairline that appears once
 * the page has scrolled. The listener is passive and rAF-throttled, and it
 * writes a single data attribute rather than React state per frame.
 *
 * backdrop-filter is confined to a 64px bar. A full-viewport blur is a real
 * compositing cost during scroll on low-end Android; a nav-sized one is not.
 */
export function SiteNav({ mark, markSuffix, links }: Props) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      aria-label="Primary"
      data-scrolled={scrolled || undefined}
      className="fixed inset-x-0 top-0 z-50 border-transparent border-b transition-colors duration-200 ease-standard data-[scrolled]:border-hairline data-[scrolled]:bg-bg/80 data-[scrolled]:backdrop-blur-xl data-[scrolled]:backdrop-saturate-150"
    >
      <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between gap-6 px-6 md:px-12">
        <a href="#top" className="font-medium font-mono text-eyebrow uppercase">
          {mark} <span className="text-fg-faint">{markSuffix}</span>
        </a>

        <div className="flex items-center gap-8">
          <div className="hidden gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-eyebrow text-fg-muted uppercase transition-colors duration-200 ease-standard hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
