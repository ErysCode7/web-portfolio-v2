import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/**
 * Unit tests cover lib/ only — the pure functions whose output nobody looks at
 * (metadata, JSON-LD, sitemap mapping). Component tests are deliberately absent:
 * there is no logic in a section component, and a snapshot of one is a
 * change-detector you delete the first time you adjust spacing.
 *
 * No jsdom, no @testing-library/react, no React plugin. Nothing here renders.
 * Accessibility is asserted deterministically by the LHCI gate in CI against the
 * production build, so there is no browser-driven suite to duplicate it.
 */
export default defineConfig({
  test: {
    include: ['lib/**/*.test.ts', 'content/**/*.test.ts'],
    environment: 'node',
    passWithNoTests: false,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
})
