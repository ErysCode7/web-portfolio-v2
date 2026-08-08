/**
 * Shared shape for every icon in this folder. Underscore-prefixed per the
 * naming convention in AGENTS.md: a common module belonging to one feature
 * domain, not something the rest of the app imports.
 *
 * `className` is the ONLY prop. Size, colour and spacing are Tailwind's job —
 * an icon that takes a `size` number reimplements the scale badly and puts a
 * second source of truth next to the one in globals.css.
 *
 * Deliberately no `cn()` in these components. Two of them render inside
 * 'use client' trees, and importing cn there drags clsx + tailwind-merge
 * (5.5 kB gzipped) into the browser bundle for no benefit — see the
 * client-bundle note in lib/utils.ts. A plain default is enough: the caller
 * either passes a class or gets `size-4`.
 */
export type IconProps = {
  className?: string
}

/**
 * Every icon is drawn on a 24×24 grid and inherits colour from `currentColor`.
 *
 * The grid is the whole point. `strokeWidth` is relative to the viewBox, so a
 * 1.8 stroke on a 16 grid rendered at 10px and a 1.8 stroke on a 24 grid
 * rendered at 16px produce visibly different weights (1.13px vs 1.20px). The
 * previous icons in this repo drew on both grids and landed on three different
 * optical weights. One grid means `size-4` means the same thing everywhere.
 */
export const ICON_VIEW_BOX = '0 0 24 24'

/** UI icons only. Brand marks are solid shapes and set `fill` instead. */
export const ICON_STROKE_WIDTH = 1.75
