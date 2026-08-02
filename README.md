# Portfolio

Personal portfolio site. Single scroll-driven page plus per-project detail routes.

**Live:** _not deployed yet_

`package.json` already tells you *what* is installed. This file is for *why*, because
most of the interesting decisions here are ones where the obvious answer is currently wrong.

---

## Stack

| Package        | Version   | Why this one                                                                                            |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| Next.js        | 16.2.12   | App Router, Turbopack (now the default bundler), everything statically prerendered.                     |
| React          | 19.2.8    |                                                                                                          |
| TypeScript     | **7.0.2** | The Go-native compiler. Full typecheck of this repo runs in **~570ms**.                                  |
| Tailwind CSS   | 4.3.3     | CSS-first. There is no `tailwind.config.ts` — the design tokens *are* the `@theme` block in `globals.css`. |
| Biome          | 2.5.6     | Linter **and** formatter, one Rust binary. `biome ci` over the repo: **7ms**.                            |
| Vitest         | 4.1.10    | `lib/` only. See "Testing".                                                                              |
| Lefthook       | 2.1.10    | Git hooks. Budgeted in milliseconds — see "Hooks".                                                       |

Node is pinned in `.node-version`. Package manager is pnpm.

---

## Decisions worth explaining

### Biome instead of ESLint + Prettier — forced by TypeScript 7, then kept on merit

TypeScript 7.0 ships **without a stable programmatic compiler API** (it returns in 7.1).
You can verify this in your own `node_modules`: `typescript/lib/` contains `tsc.js` and
`getExePath.js` and nothing else — there is no `typescript.js` to import.

Every tool that reaches into the compiler broke on that. `typescript-eslint@8.65.0`
declares `peerDependencies.typescript: ">=4.8.4 <6.1.0"`, so **ESLint + TS 7 is not a
compatibility question, it is uninstallable.** Biome runs type-aware rules in its own
Rust inference engine and has no such dependency.

What that costs, stated plainly:

- No `eslint-config-next`. Biome's `next` domain covers the rules that matter but is not a 1:1 port.
- Tailwind class sorting (`useSortedClasses`) is a nursery rule with a hardcoded config that
  cannot see our `@theme` tokens, so it is **off**. A linter half-doing this is worse than not doing it.
- No MDX formatting at all. Irrelevant here — content is typed TS, not MDX.

### `experimental.useTypeScriptCli` is not optional

Next loads TypeScript as a JS module to read tsconfig paths. With TS 7 that resolution
fails and `next build` reports TypeScript as **missing** while it is plainly installed.
The flag makes Next shell out to the real `tsc` binary. Remove it and the build stops working.

Revisit when 7.1 lands — Renovate labels that PR `ts-api-watch`.

### One font file, and no mono webfont

Inter variable, latin, self-hosted by `next/font` with a metric-matched fallback so
`display: swap` cannot shift layout.

`next/font` emits seven `.woff2` files into the build — one per unicode subset — but
**preloads exactly one, and a latin page fetches only that one: 47 kB.** The others sit
behind `unicode-range` and are never requested. Counting the build directory rather than
the network waterfall overstates this by roughly 4×, which is worth knowing before anyone
"optimizes" it.

The mono face is a system stack (`SF Mono`, `JetBrains Mono`, `ui-monospace`) and ships
**zero bytes**. At 12px uppercase with 0.08em tracking those faces are indistinguishable,
and a second webfont would have cost more than all the CSS on the page.

### `biome.jsonc`, not `biome.json`

`biome.json` is parsed as strict JSON. A comment in it is a parse error — and Biome
responds by **silently falling back to its defaults** rather than failing. The symptom is
your whole repo quietly reformatting to tabs. The `.jsonc` extension makes comments legal,
and the config is worth commenting.

### Testing: what is here and what is deliberately absent

Unit-testing presentational components would be theatre. There is no logic in a section
component, and a snapshot of one is a change-detector you delete the first time you adjust spacing.

So Vitest covers **`lib/` only** — the metadata and JSON-LD builders. Those earn tests for a
specific reason: their output is invisible. A broken heading shows up in 200ms; a malformed
`sameAs` array stays broken until Search Console complains three weeks later. Test where the
feedback loop is broken.

Content correctness is not a test at all — `content/schema.ts` parses at import, so bad
content fails `next build`. That is strictly better than a test, because it cannot be skipped.

No `@testing-library/react`, no jsdom. Nothing here renders in a test.

There is no browser-driven suite either. A Playwright layer was scaffolded and removed: for a
static marketing page it was three specs plus a browser download in CI to assert that links
navigate and that axe finds nothing — and the second half is already covered deterministically
by the LHCI accessibility gate, which has to run the production build anyway. Reintroduce it
when there is a real user flow (a form, a multi-step interaction) whose breakage would be
silent.

---

## Structure

```
app/          routes + SEO file conventions (sitemap, robots, manifest, opengraph-image)
components/
  ui/         shadcn primitives — CLI-owned, do not hand-edit
  interactive/  the ONLY place 'use client' is allowed
  composed/   server components built from ui/
  sections/   page-level server sections
content/      typed data — the only place facts live. No React.
lib/          site.ts, metadata.ts, json-ld.ts + their tests
```

Four rules that keep this working as it grows:

1. **Dependencies point one way:** `app/` → `sections/` → `composed/` → `ui/`. Everything may
   read `lib/` and `content/`. Nothing imports upward.
2. **`'use client'` lives only in `components/interactive/`.** Those components accept
   server-rendered `children` and must never import from `sections/`. That single restriction
   is what stops the client boundary climbing the tree — and it is greppable.
3. **`content/` is inert.** It imports only its own schema. That is what would let it become a
   CMS later without touching a component.
4. **`lib/site.ts` is the only source of site facts.** Metadata, JSON-LD, sitemap, robots,
   manifest, OG image and footer all read from it. If you are typing the domain into a file, stop.

Design tokens live in exactly one place: the `@theme` block in `app/globals.css`. No component
contains a raw hex value. Note there are no `--spacing-*` overrides — Tailwind v4's default
`0.25rem` base already *is* the 4px grid.

---

## Scripts

A bare word is what you type daily; a `:` suffix is a variant.

| Script            | Does                                          |
| ----------------- | --------------------------------------------- |
| `pnpm dev`        | Dev server                                    |
| `pnpm build`      | Production build                              |
| `pnpm lint`       | Biome check (`lint:fix` to write)             |
| `pnpm typecheck`  | `tsc --noEmit`                                |
| `pnpm test`       | Vitest (`test:watch` for watch mode)          |
| `pnpm analyze`    | Build with the bundle analyzer                |
| `pnpm lhci`       | Lighthouse CI with the budget assertions      |
| **`pnpm verify`** | **lint + typecheck + test.** CI and the pre-push hook run exactly this. |

`verify` existing as one command is the point: CI and your local hook run the identical
string, so "passes locally, fails in CI" is not a thing that can happen.

---

## Hooks

| Hook         | Runs                      | Measured |
| ------------ | ------------------------- | -------- |
| `pre-commit` | Biome on staged files     | **111ms** |
| `commit-msg` | commitlint                | **272ms** |
| `pre-push`   | `pnpm verify`             | ~5s      |

`tsc` and tests deliberately do **not** run on pre-commit. Your editor already surfaces type
errors live; waiting for them at commit time is the most common cause of the `--no-verify` habit.

Hooks call binaries directly from `node_modules/.bin`. That is not stylistic — `pnpm exec`
added **365ms** to Biome and **1001ms** to commitlint in measurement, entirely in package-manager
resolution.

There is no `lint-staged`: `biome check --staged` does the same filtering natively.

**Commit types:** `feat` `fix` `perf` `refactor` `style` `content` `test` `build` `ci` `docs` `chore` `revert`.
`content` earns its slot — editing a project description is neither a feature nor a fix, and
folding it into `chore` destroys the one thing this history is good for.

---

## Budgets

Measured on the scaffold build, gzipped, modern browsers (excludes the `noModule` legacy
bundle, which Chrome never requests).

| Metric              | Measured | Enforced at | Where                     |
| ------------------- | -------- | ----------- | ------------------------- |
| Initial JS          | 151 kB   | 165 kB      | LHCI — **blocks merge**   |
| CSS                 | 13 kB    | 20 kB       | LHCI — **blocks merge**   |
| Fonts               | 47 kB    | 95 kB       | LHCI — **blocks merge**   |
| Total transfer      | 231 kB   | 290 kB      | LHCI — **blocks merge**   |
| Lighthouse a11y     | —        | 100         | LHCI — **blocks merge**   |
| Lighthouse SEO      | —        | 100         | LHCI — **blocks merge**   |
| Lighthouse perf     | —        | ≥95         | LHCI — **warns only**     |

The split is deliberate. Accessibility, SEO and resource-size audits are **deterministic** —
same input, same result — so they gate. Timing metrics swing ±15 points on a shared CI runner,
so they warn. A gate nobody can pass gets disabled within a week, and then you have neither.

Field metrics (LCP ≤1.5s, INP ≤150ms, CLS ≤0.02, TTFB ≤400ms) are monitored in production,
not gated in CI. Lab timings on a GitHub runner are not evidence about real users.

---

## Open decisions

These are unresolved and marked `TODO(owner)` in code:

1. **Domain.** `lib/site.ts` has a placeholder. One value; everything else derives from it.
2. **The 47 kB font.** A fifth of page weight, and the largest single asset. Options: keep
   it, restrict to 2–3 static weight cuts, or drop to a system stack for zero bytes.
3. **Licence.** Currently none — all rights reserved. MIT here would licence away your bio
   and project write-ups, which is probably not intended.
4. **Contact form backend.** Decides whether this repo has any secrets, and therefore whether
   typed env validation is worth adding at all.
5. **Real content.** `content/*.ts` are empty arrays; `lib/site.ts` is placeholder text.
6. **OG font.** `app/opengraph-image.tsx` currently uses the bundled default face. To use Inter,
   add a **static** cut at `assets/` — satori cannot resolve variable font axes.
