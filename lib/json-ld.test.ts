import { describe, expect, it } from 'vitest'
import { buildBreadcrumbs, buildPerson, buildProfilePage, buildProjectJsonLd } from '@/lib/json-ld'
import { site } from '@/lib/site'

/**
 * These functions produce output nobody looks at. A broken heading is visible
 * in 200ms; a malformed sameAs array is invisible until Search Console
 * complains weeks later. That broken feedback loop is the whole reason these
 * are the only unit tests in the repo.
 */

describe('buildPerson', () => {
  it('lists every social as an absolute sameAs URL', () => {
    const person = buildPerson()
    expect(person.sameAs).toHaveLength(site.socials.length)
    for (const url of person.sameAs as string[]) {
      expect(() => new URL(url)).not.toThrow()
      expect(url.startsWith('https://')).toBe(true)
    }
  })

  it('prefixes email with mailto:, which schema.org requires', () => {
    expect(buildPerson().email).toBe(`mailto:${site.email}`)
  })
})

describe('buildProfilePage', () => {
  it('is a self-contained document with @context and a Person mainEntity', () => {
    const page = buildProfilePage()
    expect(page['@context']).toBe('https://schema.org')
    expect(page['@type']).toBe('ProfilePage')
    expect(page.mainEntity).toMatchObject({
      '@type': 'Person',
      name: site.name,
    })
  })
})

describe('buildProjectJsonLd', () => {
  const project = {
    slug: 'ledger',
    eyebrow: 'Design system',
    title: 'Ledger',
    summary: 'Six surfaces had drifted into six palettes.',
    result: '190 components unified in eleven weeks.',
    tech: ['TypeScript', 'Style Dictionary'],
    links: [
      { label: 'Live', href: 'https://example.com/ledger' },
      { label: 'Source', href: 'https://github.com/example/ledger' },
    ],
    updatedAt: '2026-05-01',
    featured: true,
  }

  it('builds an absolute url from the slug rather than concatenating strings', () => {
    expect(buildProjectJsonLd(project).url).toBe(`${site.url}/projects/ledger`)
  })

  it('picks up codeRepository from a source-ish link label', () => {
    expect(buildProjectJsonLd(project).codeRepository).toBe('https://github.com/example/ledger')
  })

  it('omits codeRepository entirely when there is no source link', () => {
    const noSource = {
      ...project,
      links: [{ label: 'Live', href: 'https://example.com' }],
    }
    expect('codeRepository' in buildProjectJsonLd(noSource)).toBe(false)
  })

  it('uses the content updatedAt, never a build timestamp', () => {
    expect(buildProjectJsonLd(project).dateModified).toBe('2026-05-01')
  })
})

describe('buildBreadcrumbs', () => {
  it('numbers positions from 1 and resolves every item to an absolute URL', () => {
    const crumbs = buildBreadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: 'Ledger', path: '/projects/ledger' },
    ])
    const items = crumbs.itemListElement as unknown as {
      position: number
      item: string
    }[]

    expect(items.map((i) => i.position)).toEqual([1, 2, 3])
    expect(items[2]?.item).toBe(`${site.url}/projects/ledger`)
  })
})
