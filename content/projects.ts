import { defineContent, projectSchema } from '@/content/schema'

/**
 * Featured projects. Each record drives the card on /, the /projects/[slug]
 * route, that route's OG image, its SoftwareSourceCode JSON-LD, and its sitemap
 * entry. Adding a record here is the only step needed to bring a project route
 * into existence — there is no second place to register it.
 *
 * TODO(owner): placeholder content. Replace with real projects — the
 * specificity is the entire difference between a portfolio and a template.
 */
export const projects = defineContent(projectSchema, [
  {
    slug: 'ledger',
    eyebrow: 'Design system · Tessellate',
    title: 'Ledger — a token pipeline nobody has to think about',
    summary:
      'Six product surfaces had drifted into six palettes and four spacing scales. I built a pipeline that treats Figma variables as the source of truth and emits typed CSS custom properties, so drift becomes a failing build rather than a design review.',
    result:
      '190 components unified in eleven weeks, CSS down 38%, and a theme swap that now takes an afternoon instead of a quarter.',
    tech: ['TypeScript', 'Style Dictionary', 'Figma API', 'CI'],
    links: [
      { label: 'Live', href: 'https://example.com/ledger' },
      { label: 'Source', href: 'https://github.com/example/ledger' },
    ],
    updatedAt: '2026-05-18',
    featured: true,
  },
  {
    slug: 'shift-grid',
    eyebrow: 'Data-dense UI · Cadence Health',
    title: 'Shift Grid — 50,000 cells at 60fps',
    summary:
      'Schedulers were waiting a third of a second for every keystroke because the grid re-rendered whole months. I replaced it with windowed rendering over an immutable interval index, and moved conflict detection into a worker.',
    result:
      'Sub-16ms interactions on a five-year-old clinic laptop, and support tickets about "the calendar freezing" went to zero.',
    tech: ['React', 'Web Workers', 'Virtualization', 'Playwright'],
    links: [
      { label: 'Case study', href: 'https://example.com/shift-grid' },
      { label: 'Source', href: 'https://github.com/example/shift-grid' },
    ],
    updatedAt: '2026-03-02',
    featured: true,
  },
  {
    slug: 'fieldnote',
    eyebrow: 'Open source · Personal',
    title: 'Fieldnote — an editor that works on a train',
    summary:
      'Every note app I liked fell apart without signal. Fieldnote keeps the full document model in IndexedDB and treats the network as an optimization, reconciling with a CRDT when it comes back.',
    result:
      '2.4k stars, a 34KB gzipped core, and nine months of daily use without a merge conflict I had to resolve by hand.',
    tech: ['Yjs', 'IndexedDB', 'Vite', 'Vanilla TS'],
    links: [
      { label: 'Try it', href: 'https://example.com/fieldnote' },
      { label: 'GitHub', href: 'https://github.com/example/fieldnote' },
    ],
    updatedAt: '2026-06-24',
    featured: true,
  },
])
