import { ImageResponse } from 'next/og'
import { projects } from '@/content/projects'
import { site } from '@/lib/site'

export const alt = 'Project case study'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** One image per project, generated at build. Same template as the root card. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)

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
        {project?.eyebrow ?? site.name}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', width: 96, height: 4, backgroundColor: '#0A84FF' }} />
        <div
          style={{
            display: 'flex',
            fontSize: 56,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#F5F5F7',
            maxWidth: 960,
          }}
        >
          {project?.title ?? 'Case study'}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: '-0.01em',
            color: 'rgba(245,245,247,0.66)',
          }}
        >
          {site.name} · {site.role}
        </div>
      </div>
    </div>,
    size,
  )
}
