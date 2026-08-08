import type { ComponentType } from 'react'
import type { IconProps } from '@/components/icons/_icon-props'
import GithubIcon from '@/components/icons/github'
import InstagramIcon from '@/components/icons/instagram'
import LinkedinIcon from '@/components/icons/linkedin'
import { type Site, site } from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * The social icon row, shared by the Contact section and the footer.
 *
 * The glyphs live in components/icons/ — one file per icon, imported directly
 * rather than through a barrel. A barrel here would be a bundle hazard: this
 * component is a server component, but the icons folder is also imported by
 * theme-toggle, which is not, and an index re-export makes it easy for a client
 * tree to pull in glyphs it never renders.
 */

/**
 * Keyed by the `icon` literal in lib/site.ts, not by the display label.
 *
 * Typing the record against the union means adding a social entry without a
 * matching glyph fails `tsc`, and there is no `?? ''` fallback that can render
 * an invisible icon. Same principle as parsing content at import: config that
 * can be wrong should break where it is cheap to fix.
 */
type SocialIcon = Site['socials'][number]['icon']

const ICONS: Record<SocialIcon, ComponentType<IconProps>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
}

/**
 * `size="sm"` is the footer treatment: borderless and quieter, so the row reads
 * as a sign-off rather than competing with the same links in Contact.
 *
 * `rel="me"` states that the profile at the other end is the same person. It is
 * the signal IndieAuth consumes and GitHub honours on profile links; Instagram
 * ignores it, which costs nothing. It describes the relationship, not the
 * placement, so it stays on both.
 */
export default function SocialLinks({ size = 'md' }: Readonly<{ size?: 'sm' | 'md' }>) {
  const small = size === 'sm'

  return (
    <ul className={cn('flex list-none p-0', small ? 'gap-1' : 'gap-2')}>
      {site.socials.map((social) => {
        const Icon = ICONS[social.icon]

        return (
          <li key={social.href}>
            <a
              href={social.href}
              target="_blank"
              rel="me noreferrer"
              className={cn(
                'grid place-items-center text-fg-muted transition duration-200 ease-standard hover:-translate-y-0.5 hover:text-fg',
                {
                  'size-8 rounded-md hover:bg-elevated': small,
                  'size-10 rounded-control border border-hairline hover:border-hairline-strong':
                    !small,
                },
              )}
            >
              <Icon className={small ? 'size-3.5' : 'size-4'} />
              <span className="sr-only">{social.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
