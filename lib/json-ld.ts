import type {
  BreadcrumbList,
  Person,
  ProfilePage,
  SoftwareSourceCode,
  WithContext,
} from 'schema-dts'
import type { Project } from '@/content/schema'
import { absoluteUrl, site } from '@/lib/site'

/**
 * JSON-LD builders. Pure functions of `site` + content — which is exactly why
 * these are the thing worth unit-testing. Their output is invisible in the
 * browser, so a malformed `sameAs` array stays broken until Search Console
 * complains weeks later.
 *
 * Typed with schema-dts (types only, zero runtime bytes).
 *
 * Deliberately NOT included:
 *   WebSite  — its payoff is the sitelinks searchbox, which needs a
 *              potentialAction: SearchAction. There is no search. Without that
 *              it restates name and url, which Google already derives.
 *   Organization, WebPage, ItemList, FAQPage, Occupation — none produces a rich
 *              result for this content type, and each is a surface that goes
 *              stale and generates a Search Console warning nobody fixes.
 */

/**
 * schema-dts models every type as a union that includes `string` (for a bare
 * URL reference). Extracting the object member gives callers real property
 * access instead of `string | PersonLeaf`, which is what the tests assert on.
 */
type Node<T, Name extends string> = Extract<T, { '@type': Name }>

export function buildPerson(): Node<Person, 'Person'> {
  return {
    '@type': 'Person',
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    description: site.description,
    email: `mailto:${site.email}`,
    sameAs: site.socials.map((s) => s.href),
    knowsAbout: [...site.knowsAbout],
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressCountry: site.country,
    },
  }
}

/** Root page. Google's documented type for a personal profile page. */
export function buildProfilePage(): WithContext<Node<ProfilePage, 'ProfilePage'>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: site.url,
    name: `${site.name} — ${site.role}`,
    mainEntity: buildPerson(),
  }
}

/**
 * SoftwareSourceCode rather than the broader CreativeWork: it is a subtype, it
 * is accurate for every project here, and `codeRepository` only exists on it —
 * putting a repo URL on a plain CreativeWork does not typecheck and would not
 * validate.
 */
export function buildProjectJsonLd(
  project: Project,
): WithContext<Node<SoftwareSourceCode, 'SoftwareSourceCode'>> {
  const source = project.links.find((l) => /source|github/i.test(l.label))

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    dateModified: project.updatedAt,
    author: buildPerson(),
    keywords: project.tech.join(', '),
    ...(source ? { codeRepository: source.href } : {}),
  }
}

/**
 * Only emitted on detail routes, where a real hierarchy exists. On a
 * single-page site this would have been a lie.
 */
export function buildBreadcrumbs(
  trail: { name: string; path: string }[],
): WithContext<Node<BreadcrumbList, 'BreadcrumbList'>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}
