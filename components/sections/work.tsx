import Link from 'next/link'
import { ProjectMedia } from '@/components/composed/project-media'
import { SectionHead } from '@/components/composed/section-head'
import { projects } from '@/content/projects'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <SectionHead
        eyebrow="Selected work"
        title="Three things worth explaining."
        id="work-title"
        lede="Problem, approach, result. Everything else is in the repos."
      />

      <div className="flex flex-col gap-24">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            {/* Alternating layout. The media moves, the reading order does not:
                on mobile and for screen readers the text always comes first. */}
            <div
              className={`flex flex-col items-start gap-4 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
            >
              <p className="font-medium font-mono text-eyebrow text-fg-muted uppercase">
                {project.eyebrow}
              </p>
              <h3 className="text-h3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors duration-200 ease-standard hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="max-w-[46ch] text-fg-muted text-sm">{project.summary}</p>
              <p className="max-w-[46ch] text-fg-muted text-sm">
                <strong className="font-medium text-fg">Result:</strong> {project.result}
              </p>

              <ul className="flex list-none flex-wrap gap-2 p-0 pt-1">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-hairline px-2 py-1 font-mono text-eyebrow text-fg-muted uppercase"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex gap-6 pt-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 border-hairline-strong border-b pb-1 font-mono text-eyebrow text-fg uppercase transition-colors duration-200 ease-standard hover:border-accent hover:text-accent"
                >
                  Read the case study
                </Link>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-hairline-strong border-b pb-1 font-mono text-eyebrow text-fg uppercase transition-colors duration-200 ease-standard hover:border-accent hover:text-accent"
                  >
                    {/* Link text names the destination and the project, so it
                        still makes sense read out of context in a link list. */}
                    <span className="sr-only">{project.title}: </span>
                    {link.label}
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      className="size-2.5"
                    >
                      <path d="M5 11L11 5M6 5h5v5" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
              <ProjectMedia slug={project.slug} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
