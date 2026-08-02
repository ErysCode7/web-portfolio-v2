import { defineContent, skillGroupSchema } from '@/content/schema'

/**
 * Grouped by the problem, not by logo. Deliberately no proficiency ratings:
 * a bar chart claiming "React 85%" is unfalsifiable and everyone knows it.
 * Everything listed is something shipped and maintained in production.
 *
 * TODO(owner): placeholder content.
 */
export const skillGroups = defineContent(skillGroupSchema, [
  {
    domain: 'Core',
    items: ['TypeScript', 'React', 'Web Components', 'CSS architecture', 'HTML semantics'],
  },
  {
    domain: 'Systems & design',
    items: [
      'Design tokens',
      'Figma → code pipelines',
      'ARIA patterns',
      'Storybook',
      'Visual regression',
    ],
  },
  {
    domain: 'Performance',
    items: [
      'Core Web Vitals',
      'Bundle budgets',
      'Virtualization',
      'Streaming SSR',
      'DevTools traces',
    ],
  },
  {
    domain: 'Realtime & data',
    items: ['CRDTs / Yjs', 'WebSockets', 'IndexedDB', 'Optimistic UI', 'TanStack Query'],
  },
  {
    domain: 'Platform',
    items: ['Next.js', 'Vite', 'Node', 'Playwright', 'GitHub Actions'],
  },
  {
    domain: 'Adjacent',
    items: ['Interface design', 'Technical writing', 'Mentoring', 'Accessibility audits'],
  },
])
