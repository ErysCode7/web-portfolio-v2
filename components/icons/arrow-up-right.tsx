import { ICON_STROKE_WIDTH, ICON_VIEW_BOX, type IconProps } from '@/components/icons/_icon-props'

/**
 * Leaves-this-page affordance on project links. Distinct from ArrowRightIcon on
 * purpose: a right arrow means "continue", a diagonal one means "opens
 * elsewhere", and using one for both loses a signal readers rely on.
 */
export default function ArrowUpRightIcon({ className = 'size-4' }: Readonly<IconProps>) {
  return (
    <svg
      viewBox={ICON_VIEW_BOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={ICON_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}
