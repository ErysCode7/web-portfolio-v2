import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProjectMedia } from '@/components/composed/project-media'
import { JsonLd } from '@/components/json-ld'
import { projects } from '@/content/projects'
import { buildBreadcrumbs, buildProjectJsonLd } from '@/lib/json-ld'
import { buildMetadata } from '@/lib/metadata'

type Params = { params: Promise<{ slug: string }> }

/** Every project becomes a static route at build. No runtime rendering. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}

  // Returns only the delta — title, description, canonical, og. Everything else
  // inherits from the root metadata object.
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: 'article',
  })
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <main id="main" className="mx-auto w-full max-w-page px-6 pt-32 pb-24 md:px-12">
      <nav aria-label="Breadcrumb" className="mb-12">
        <ol className="flex list-none flex-wrap gap-2 p-0 font-mono text-eyebrow text-fg-muted uppercase">
          <li>
            <Link href="/" className="transition-colors duration-200 ease-standard hover:text-fg">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-fg-faint">
            /
          </li>
          <li aria-current="page" className="text-fg">
            {project.eyebrow}
          </li>
        </ol>
      </nav>

      <header className="flex flex-col gap-4 border-hairline border-b pb-12">
        <p className="font-medium font-mono text-eyebrow text-fg-muted uppercase">
          {project.eyebrow}
        </p>
        <h1 className="max-w-[20ch] text-h1">{project.title}</h1>
      </header>

      <div className="grid gap-12 py-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="flex max-w-measure flex-col gap-6">
          <p className="text-body text-fg-muted">{project.summary}</p>
          <p className="text-body text-fg-muted">
            <strong className="font-medium text-fg">Result:</strong> {project.result}
          </p>

          <div className="flex gap-6 pt-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border-hairline-strong border-b pb-1 font-mono text-eyebrow text-fg uppercase transition-colors duration-200 ease-standard hover:border-accent hover:text-accent"
              >
                <span className="sr-only">{project.title}: </span>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <ProjectMedia slug={project.slug} />
          <dl className="m-0 flex flex-col gap-3">
            <dt className="font-mono text-eyebrow text-fg-muted uppercase">Built with</dt>
            <dd className="m-0 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-hairline px-2 py-1 font-mono text-eyebrow text-fg-muted uppercase"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </dl>
        </div>
      </div>

      {/* BreadcrumbList is emitted here and nowhere else: it is only truthful
          where a real hierarchy exists. On a single-page site it would be a lie. */}
      <JsonLd data={buildProjectJsonLd(project)} />
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
    </main>
  )
}
