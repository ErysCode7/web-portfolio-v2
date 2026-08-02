import { SectionHead } from '@/components/composed/section-head'
import { ContactForm } from '@/components/interactive/contact-form'
import { CopyButton } from '@/components/interactive/copy-button'
import { site } from '@/lib/site'

const ICONS: Record<string, string> = {
  GitHub:
    'M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.8 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C18.4 4.6 19.4 5 19.4 5c.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.8-5.8 7.8-10.9C23.5 5.7 18.3.5 12 .5z',
  LinkedIn:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4z',
  Mastodon:
    'M21.3 8.4c0-4.2-2.7-5.4-2.7-5.4C17.2 2.4 15 2.1 12.6 2h-.06c-2.4 0-4.5.3-5.9.96 0 0-2.7 1.2-2.7 5.4v3.3c0 4.5.7 8.9 5.4 9.1 1.7.05 3.2.09 4.8-.1v-2c-1.5.2-2.9.2-4.4.1-2.6-.14-2.9-1.9-2.9-3.3 1.7.4 3.5.6 5.3.6.4 0 .8 0 1.2-.02 1.8-.05 3.4-.3 4.9-.5v-1.9c-1.5.3-3.1.5-4.9.5-.4 0-.8 0-1.2.02-1.8.05-3.5-.2-5.3-.6V8.6c0-1.5.4-2.2 1.3-2.6.9-.4 2.4-.5 4.4-.4h.06c2 0 3.5.1 4.4.4.9.4 1.3 1.1 1.3 2.6v5.8h2z',
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <SectionHead
        eyebrow="Contact"
        title="Tell me what's broken."
        id="contact-title"
        lede="I read everything. If you're hiring, a link to the product beats a job description."
      />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="reveal">
          <CopyButton value={site.email} />

          <ul className="mt-8 flex list-none gap-2 p-0">
            {site.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="me noreferrer"
                  className="grid size-10 place-items-center rounded-control border border-hairline text-fg-muted transition duration-200 ease-standard hover:-translate-y-0.5 hover:border-hairline-strong hover:text-fg"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4"
                  >
                    <path d={ICONS[social.label] ?? ''} />
                  </svg>
                  {/* Real text rather than aria-label: it survives translation,
                      and an icon-only link with no content is invisible to some
                      older assistive tech even when labelled. */}
                  <span className="sr-only">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
