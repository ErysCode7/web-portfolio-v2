import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * Statically optimized at build in Next 16 (no request-time APIs are used), so
 * "dynamic" here costs nothing at runtime — it is a build-time static asset
 * with a template that project routes can reuse.
 *
 * Node runtime, deliberately. The widely-copied edge pattern
 * (`export const runtime = 'edge'` + `fetch(new URL('./font.ttf', import.meta.url))`)
 * is outdated and is the single most common cause of OG images rendering in a
 * fallback serif.
 *
 * TODO(owner): to use Inter here, drop a STATIC weight cut at
 * assets/Inter-SemiBold.ttf and pass it through the `fonts` option:
 *
 *   const inter = await readFile(join(process.cwd(), 'assets/Inter-SemiBold.ttf'))
 *   ... new ImageResponse(<JSX/>, { ...size, fonts: [{ name: 'Inter', data: inter, weight: 600, style: 'normal' }] })
 *
 * It MUST be a static cut, not a variable font — satori does not resolve
 * variable axes, and a variable file renders at the default instance or fails.
 * That file lives in assets/ and is never served to a browser.
 * Until then this uses next/og's bundled default face.
 *
 * Design constraints, so it survives Slack's ~360px thumbnail: nothing below
 * 28px, roughly twelve words maximum. Verify by viewing the output at 25%.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#08090A',
        padding: 80,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 24,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'rgba(245,245,247,0.66)',
        }}
      >
        {site.city} · Available
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* The single accent element. Under 5% of pixels, as in the design system. */}
        <div
          style={{
            display: 'flex',
            width: 96,
            height: 4,
            backgroundColor: '#0A84FF',
          }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#F5F5F7',
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 32,
            letterSpacing: '-0.01em',
            color: 'rgba(245,245,247,0.66)',
            maxWidth: 900,
          }}
        >
          {site.role}
        </div>
      </div>
    </div>,
    size,
  )
}
