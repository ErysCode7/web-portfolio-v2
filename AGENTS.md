# AGENTS.md

Instructions for AI coding agents working in this repository. Human-facing rationale —
*why* each tool was chosen, with measurements — lives in [README.md](README.md). This file is
the operational contract: what the project is, what you may change, and the conventions that
must hold.

---

## What this project is

A personal portfolio site: one scroll-driven homepage plus per-project detail routes at
`/projects/[slug]`. Everything is statically prerendered. There is no database, no API layer,
no auth, and no runtime data fetching — content is typed TypeScript that ships in the bundle.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript **7** · Tailwind CSS 4
(CSS-first) · Biome (lint + format) · Vitest · Lefthook · pnpm.

---

## Commands

| Command          | Use                                                          |
| ---------------- | ------------------------------------------------------------ |
| `pnpm dev`       | Dev server                                                   |
| `pnpm build`     | Production build                                             |
| `pnpm lint`      | Biome check — `pnpm lint:fix` to write fixes                 |
| `pnpm typecheck` | `tsc --noEmit`                                                |
| `pnpm test`      | Vitest run                                                    |
| **`pnpm verify`**| **lint + typecheck + test.** Run this before declaring done.  |

`pnpm verify` is byte-identical to the CI job and the pre-push hook. If it passes, CI passes.
Never use `--no-verify` to get past a hook.

---

## Naming conventions

These are non-negotiable. Match them in every new file, folder, symbol, and identifier.

| Case            | Applies to                                                        |
| --------------- | ----------------------------------------------------------------- |
| `kebab-case`    | **All** folders and files                                         |
| `_kebab-case`   | A **feature domain's** own common modules                         |
| `-kebab-case`   | A **route domain's** own common modules                           |
| `PascalCase`    | Classes and types (incl. interfaces, enums, type aliases)         |
| `snake_case`    | Database tables and columns                                       |
| `camelCase`     | Functions, zod schemas, variables, object keys, everything else   |

### File and folder naming

Every path segment is kebab-case, with no exceptions for components:

```
components/interactive/local-time.tsx    ✅
components/composed/social-links.tsx     ✅
lib/json-ld.ts                           ✅
components/interactive/LocalTime.tsx     ❌ PascalCase file
lib/jsonLd.ts                            ❌ camelCase file
```

The Next.js App Router file conventions (`page.tsx`, `layout.tsx`, `route.ts`,
`opengraph-image.tsx`, `not-found.tsx`) and dynamic segments (`[slug]`, `[...rest]`) are
framework-reserved and already kebab-case — use them verbatim.

### `_kebab-case` — feature-domain common modules

A leading underscore marks modules shared *within one feature domain* and nowhere else. In the
App Router an `_`-prefixed folder is also **private**: Next excludes it from routing entirely,
so it is safe to colocate non-route files under `app/`.

```
app/projects/_project-card/       shared only by the projects feature
app/projects/_use-filters.ts
```

Reach for this the moment two files in the same domain need the same thing. If a third domain
needs it, it is no longer domain-specific — promote it to `components/composed/` or `lib/`.

### `-kebab-case` — route-domain common modules

A leading hyphen marks modules common to **one route domain** — the pieces a specific route
tree needs that are not themselves routes and not reusable beyond it.

```
app/projects/[slug]/-detail-header.tsx
app/projects/-projects-nav.tsx
```

The distinction from `_`: `_` scopes to a *feature* (a coherent unit of behaviour), `-` scopes
to a *route* (a coherent unit of URL). When both readings fit, prefer `_`.

### Symbols

```ts
type HeroVariant = { ... }                       // PascalCase — type
export const projectSchema = z.object({ ... })   // camelCase — zod schema
export function absoluteUrl(path: string) { }    // camelCase — function
const ACTIVE_HERO = 'a'                          // SCREAMING_SNAKE — module constant
```

`SCREAMING_SNAKE_CASE` is the one addition to the table above: it is used for module-level
constants that act as configuration switches (`ACTIVE_HERO`, `ICONS`). Do not use it for
ordinary `const` bindings — `const url = '...'` stays camelCase.

**React components are the documented exception to camelCase-for-functions.** JSX resolves
lowercase tags as HTML elements, so a component function *must* be PascalCase — `Hero`,
`SocialLinks`, `LocalTime` — while its file stays kebab-case. This is the only place the two
diverge.

`snake_case` has no current use here: there is no database. It applies if one is ever added —
tables and columns only, never the TypeScript that reads them, which stays camelCase at the
boundary.

---

## Architecture

```
app/          routes + SEO file conventions (sitemap, robots, manifest, opengraph-image)
components/
  ui/         shadcn primitives — CLI-owned, never hand-edited (not created yet)
  interactive/  the ONLY place 'use client' is allowed
  composed/   server components built from ui/
  sections/   page-level server sections
content/      typed data — the only place facts live. No React.
lib/          site.ts, metadata.ts, json-ld.ts + their tests
```

Five rules. Breaking one is a review failure, not a preference:

1. **Dependencies point one way:** `app/` → `sections/` → `composed/` → `ui/`. Anything may
   read `lib/` and `content/`. Nothing imports upward.
2. **`'use client'` appears only in `components/interactive/`.** Those components take
   server-rendered `children` and must never import from `sections/`. This is what stops the
   client boundary climbing the tree, and it is greppable — keep it that way.
3. **`content/` is inert.** It imports only `content/schema.ts` and `lib/site.ts`. No React, no
   components, no JSX. That is what would let it become a CMS later.
4. **`lib/site.ts` is the only source of site facts.** Domain, name, socials, email, time zone.
   If you are typing a URL or the owner's name into any other file, stop — it belongs there.
   It is imported by client components, so it must never contain a secret.
5. **Design tokens live in exactly one place:** the `@theme` block in `app/globals.css`. There
   is no `tailwind.config.ts`. No component may contain a raw hex value; use the token
   utilities (`text-fg-muted`, `border-hairline`, `bg-accent`, `ease-standard`, …).

Path alias: `@/*` → repo root. Use `@/lib/site`, not `../../lib/site`.

---

## Content

All content is typed and validated by zod in [content/schema.ts](content/schema.ts). Schemas
parse **at module load**, so malformed content fails `next build` rather than rendering an
empty section in production.

Add content through the existing pattern — never bypass the schema:

```ts
export const projects = defineContent(projectSchema, [ /* ... */ ])
```

If a field needs to change shape, change the schema first; the inferred type propagates and
`pnpm typecheck` shows you every call site. Do not hand-write an interface alongside a schema —
a parallel type that can drift is the thing the schema exists to prevent.

---

## Constraints to know before you edit

- **TypeScript 7 has no stable programmatic compiler API.** Anything that imports the compiler
  (ESLint + typescript-eslint, ts-morph, most codemod tools) is *uninstallable* here, not merely
  discouraged. Do not propose adding ESLint or Prettier — Biome is both, deliberately.
- **`experimental.useTypeScriptCli: true` in `next.config.ts` is load-bearing.** Remove it and
  `next build` reports TypeScript as missing. Do not "clean it up".
- **`biome.jsonc`, not `biome.json`.** A comment in strict `.json` makes Biome silently fall
  back to defaults and reformat the repo to tabs.
- **Strict compiler flags are on and intentional:** `noUncheckedIndexedAccess` (every index
  access is `T | undefined` — key by id instead of indexing, see `content/hero.ts`),
  `exactOptionalPropertyTypes` (omit optional keys; never set them to `undefined`), and
  `verbatimModuleSyntax` (type-only imports **must** use `import type`).
- **Tests cover `lib/` and `content/` only** (`vitest.config.ts` restricts the include glob).
  Do not add component tests, jsdom, or `@testing-library/react` — there is no logic in a
  section component and a snapshot of one is a change-detector. Accessibility is gated
  deterministically by Lighthouse CI against the production build.
- **Performance budgets block merge**: initial JS 165 kB, CSS 20 kB, fonts 95 kB, total
  290 kB (gzipped), plus Lighthouse a11y and SEO at 100. Adding a dependency to a client
  component spends that budget — check `pnpm analyze` before you do.
- **Placeholder content is flagged.** `lib/site.ts` and `content/*.ts` describe an invented
  persona and carry `TODO(owner)` markers. Do not treat any of it as fact, and do not silently
  "correct" it — the open questions are listed at the end of the README.

---

## Commits

Conventional Commits, enforced by commitlint (`header-max-length` 72, lowercase subject).

**Types:** `feat` `fix` `perf` `refactor` `style` `content` `test` `build` `ci` `docs` `chore`
`revert`. Use `content` for prose/data edits — it is not a `chore`.

**Scopes** (warning, not error): `hero` `about` `skills` `experience` `work` `playground`
`contact` `footer` `nav` `ui` `tokens` `seo` `a11y` `perf` `og` `deps` `ci`.

---

## Definition of done

1. `pnpm verify` passes.
2. New files and symbols follow the naming table above.
3. No new `'use client'` outside `components/interactive/`.
4. No raw hex colours, no hardcoded site facts, no schema bypassed.
5. If the change affects the rendered page, `pnpm build` still succeeds (content schemas and
   the time-zone assertion run at build time).
