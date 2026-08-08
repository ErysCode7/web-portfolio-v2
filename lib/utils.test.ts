import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { cn } from '@/lib/utils'

/**
 * These tests exist for the reason stated in the README: they cover output
 * nobody looks at. A dropped class does not throw and does not fail the build —
 * the element just renders at the wrong size, and you find out from a
 * screenshot weeks later. That is precisely the broken feedback loop that earns
 * a test.
 */

describe('cn', () => {
  it('composes conditionals and filters falsy values', () => {
    expect(cn('a', false && 'b', undefined, null, 'c')).toBe('a c')
    expect(cn('a', { b: true, c: false })).toBe('a b')
    expect(cn(['a', 'b'])).toBe('a b')
  })

  it('resolves stock Tailwind conflicts, last one wins', () => {
    expect(cn('size-8', 'size-10')).toBe('size-10')
    expect(cn('px-4 py-2', 'px-6')).toBe('py-2 px-6')
  })

  /**
   * The regression this whole config exists for. Unconfigured, tailwind-merge
   * classifies an unrecognised `text-*` as a colour, so the size loses to the
   * colour and vanishes. Every case here returns only the colour on a default
   * twMerge.
   */
  describe('custom type scale is not mistaken for a text colour', () => {
    const sizes = [
      'text-eyebrow',
      'text-body',
      'text-lead',
      'text-h3',
      'text-h2',
      'text-h1',
      'text-display',
    ]

    for (const size of sizes) {
      it(`keeps ${size} alongside a colour token`, () => {
        expect(cn(size, 'text-fg-muted')).toBe(`${size} text-fg-muted`)
      })
    }

    it('still treats two sizes as a conflict', () => {
      expect(cn('text-lead', 'text-display')).toBe('text-display')
    })

    it('still treats two colours as a conflict', () => {
      expect(cn('text-fg-muted', 'text-fg')).toBe('text-fg')
    })

    it('merges the real-world eyebrow pairing intact', () => {
      expect(cn('font-mono text-eyebrow text-fg-muted uppercase')).toBe(
        'font-mono text-eyebrow text-fg-muted uppercase',
      )
    })
  })

  describe('custom scales dedupe within their own group', () => {
    it('radius', () => {
      expect(cn('rounded-control', 'rounded-card')).toBe('rounded-card')
      expect(cn('rounded-control', 'rounded-md')).toBe('rounded-md')
    })

    it('easing', () => {
      expect(cn('ease-standard', 'ease-linear')).toBe('ease-linear')
    })

    it('container widths', () => {
      expect(cn('max-w-measure', 'max-w-page')).toBe('max-w-page')
    })
  })

  it('leaves colour tokens to the built-in colour groups', () => {
    expect(cn('bg-surface', 'bg-elevated')).toBe('bg-elevated')
    expect(cn('border-hairline', 'border-hairline-strong')).toBe('border-hairline-strong')
    expect(cn('bg-surface', 'text-fg')).toBe('bg-surface text-fg')
  })
})

/**
 * The config in lib/utils.ts is a hand-maintained copy of scale names that
 * actually live in app/globals.css. Copies drift. This reads the real @theme
 * block, so adding a token to the CSS without registering it here fails CI
 * instead of silently reintroducing the dropped-class bug above.
 */
describe('cn config stays in sync with the @theme block', () => {
  const css = readFileSync(fileURLToPath(new URL('../app/globals.css', import.meta.url)), 'utf8')

  /** Base scale names only — `--text-lead--line-height` is a modifier, not a token. */
  const tokensFor = (prefix: string): string[] => {
    const found = new Set<string>()
    for (const match of css.matchAll(new RegExp(`--${prefix}-([a-z0-9-]+):`, 'g'))) {
      const name = match[1]
      if (name && !name.includes('--')) found.add(name)
    }
    return [...found].sort()
  }

  /** Names Tailwind already ships, which tailwind-merge classifies unaided. */
  const stock = {
    text: ['xs', 'sm', 'base', 'lg', 'xl'],
    radius: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
    ease: ['linear', 'in', 'out', 'in-out', 'initial'],
    container: ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
  }

  const registered = {
    text: ['eyebrow', 'body', 'lead', 'h3', 'h2', 'h1', 'display'],
    radius: ['control', 'card', 'panel', 'frame'],
    ease: ['standard'],
    container: ['measure', 'page'],
  }

  for (const [prefix, names] of Object.entries(registered)) {
    it(`every custom --${prefix}-* token is registered in cn`, () => {
      const known = new Set([...names, ...stock[prefix as keyof typeof stock]])
      const unregistered = tokensFor(prefix).filter((token) => !known.has(token))

      expect(
        unregistered,
        `add these to lib/utils.ts classGroups: ${unregistered.join(', ')}`,
      ).toEqual([])
    })

    it(`every token cn registers for --${prefix}-* exists in globals.css`, () => {
      const defined = new Set(tokensFor(prefix))
      expect(names.filter((name) => !defined.has(name))).toEqual([])
    })
  }
})
