'use client'

import { useEffect, useRef } from 'react'

/**
 * The abstract visual in the About section: a dot field whose scale falls off
 * from the centre, with the accent marking the middle.
 *
 * Canvas rather than hand-authored SVG paths, and it repaints on theme change
 * by reading the computed custom properties — so it can never disagree with the
 * palette. Explicit width/height attributes are set before first paint to keep
 * it out of CLS, and it only mounts work once (no animation loop, no rAF).
 */
export function TokenField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)

      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, rect.width, rect.height)

      const styles = getComputedStyle(document.documentElement)
      const hairline = styles.getPropertyValue('--hairline').trim()
      const accent = styles.getPropertyValue('--accent').trim()

      const step = 24
      const cols = Math.ceil(rect.width / step)
      const rows = Math.ceil(rect.height / step)
      const cx = rect.width / 2
      const cy = rect.height / 2
      const maxD = Math.hypot(cx, cy)
      const midCol = Math.floor(cols / 2)
      const midRow = Math.floor(rows / 2)

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * step + step / 2
          const y = r * step + step / 2
          const d = Math.hypot(x - cx, y - cy) / maxD
          ctx.beginPath()
          ctx.arc(x, y, Math.max(0.6, (1 - d) * 3.2), 0, Math.PI * 2)
          ctx.fillStyle = r === midRow && c === midCol ? accent : hairline
          ctx.fill()
        }
      }
    }

    draw()

    const resize = new ResizeObserver(draw)
    resize.observe(canvas)

    // next-themes flips data-theme on <html>; redraw so the dots track the palette.
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [])

  // No aria-hidden or role here. A <canvas> is focusable in some engines, and
  // hiding a focusable element makes it keyboard-reachable but invisible to a
  // screen reader. The decorative wrapper in about.tsx carries aria-hidden
  // instead, which removes the whole subtree cleanly.
  //
  // width/height are set as attributes so the box is reserved before the effect
  // runs — this graphic contributes nothing to CLS.
  return <canvas ref={ref} width={480} height={600} className="size-full" />
}
