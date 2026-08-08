import { ICON_VIEW_BOX, type IconProps } from '@/components/icons/_icon-props'

/**
 * Instagram. Unlike GitHub and LinkedIn this mark is a LINE glyph by design —
 * a rounded square, a lens circle and the flash dot — so it is stroked rather
 * than filled. That is faithful to the brand, not an inconsistency.
 *
 * The stroke is 2, not the 1.75 the UI icons use: an outlined mark reads
 * lighter than a solid one at the same weight, and the row has to look evenly
 * balanced next to two filled logos. Optical matching beats numeric matching.
 *
 * This is a geometric reconstruction, exact to the grid but not traced from
 * Instagram's own asset. If you want pixel-exact brand fidelity, swap the paths
 * for the official glyph from instagram-brand.com — the component API does not
 * change.
 */
export default function InstagramIcon({ className = 'size-4' }: Readonly<IconProps>) {
  return (
    <svg
      viewBox={ICON_VIEW_BOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      {/* The flash dot. Filled, because at 24px a 1px-stroked circle of r=1
          renders as a smudge rather than a dot. */}
      <circle cx="16.6" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}
