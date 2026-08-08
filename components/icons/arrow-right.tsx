import { ICON_STROKE_WIDTH, ICON_VIEW_BOX, type IconProps } from '@/components/icons/_icon-props'

/** Forward affordance on the primary hero CTA. Redrawn from a 16 grid. */
export default function ArrowRightIcon({ className = 'size-4' }: Readonly<IconProps>) {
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
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
