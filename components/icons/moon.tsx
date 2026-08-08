import { ICON_STROKE_WIDTH, ICON_VIEW_BOX, type IconProps } from '@/components/icons/_icon-props'

/** Shown in light mode — the icon names the theme you would switch TO. */
export default function MoonIcon({ className = 'size-4' }: Readonly<IconProps>) {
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
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}
