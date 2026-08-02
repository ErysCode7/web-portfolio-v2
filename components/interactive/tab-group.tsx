'use client'

import { type ReactNode, useId, useRef, useState } from 'react'

type Tab = { id: string; label: string; panel: ReactNode }

/**
 * Hand-rolled rather than a primitive. This is the full APG tabs pattern —
 * roving tabindex, arrow/Home/End keys, correct aria wiring — in about sixty
 * lines. A dependency for the same behaviour costs several kB of the budget
 * and buys nothing here.
 *
 * `panel` receives server-rendered content: this component switches which
 * subtree is visible, it does not own or re-render it.
 */
export function TabGroup({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0)
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1
    let next: number | null = null

    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return

    event.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex gap-1 rounded-control border border-hairline bg-surface p-1"
      >
        {tabs.map((tab, index) => {
          const selected = index === active
          return (
            <button
              key={tab.id}
              ref={(node) => {
                refs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${tab.id}`}
              aria-controls={`${uid}-panel-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`rounded-[7px] px-4 py-2 font-mono text-eyebrow uppercase transition-colors duration-200 ease-standard ${
                selected
                  ? 'bg-elevated text-fg shadow-[inset_0_0_0_1px_var(--color-hairline)]'
                  : 'text-fg-muted hover:text-fg'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${uid}-panel-${tab.id}`}
          aria-labelledby={`${uid}-tab-${tab.id}`}
          hidden={index !== active}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: APG requires a tabpanel to be focusable when it holds no focusable content — the testimonials panel is pure text, and without this a keyboard user cannot reach or scroll it
          tabIndex={0}
          className="pt-12"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  )
}
