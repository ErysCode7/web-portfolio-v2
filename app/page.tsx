import { SiteNav } from '@/components/interactive/site-nav'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Hero } from '@/components/sections/hero'
import { Playground } from '@/components/sections/playground'
import { SiteFooter } from '@/components/sections/site-footer'
import { Skills } from '@/components/sections/skills'
import { Work } from '@/components/sections/work'
import { site } from '@/lib/site'

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#playground', label: 'Playground' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Server component. Every section below is also a server component; the only
 * client JavaScript on this page comes from the six leaves in
 * components/interactive/, each imported by exactly one section.
 */
export default function HomePage() {
  return (
    <>
      <SiteNav mark={site.name} markSuffix="/ Frontend" links={NAV_LINKS} />

      <main id="main" className="mx-auto w-full max-w-page px-6 md:px-12">
        <Hero />
        <div id="about">
          <About />
        </div>
        <Skills />
        <div id="experience">
          <Experience />
        </div>
        <Work />
        <Playground />
        <Contact />
      </main>

      <SiteFooter />
    </>
  )
}
