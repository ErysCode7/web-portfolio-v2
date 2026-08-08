import { ICON_VIEW_BOX, type IconProps } from '@/components/icons/_icon-props'

/** LinkedIn. Solid mark. */
export default function LinkedinIcon({ className = 'size-4' }: Readonly<IconProps>) {
  return (
    <svg viewBox={ICON_VIEW_BOX} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4z" />
    </svg>
  )
}
