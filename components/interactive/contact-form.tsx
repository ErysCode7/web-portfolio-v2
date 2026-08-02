'use client'

import { type FormEvent, useState } from 'react'

type FieldName = 'name' | 'email' | 'message'

/**
 * Inline validation with `aria-invalid` + `aria-describedby`, and focus moves to
 * the first invalid field on submit. Errors say what to do, not "invalid input".
 *
 * `noValidate` turns off native bubbles so the messages below are the single
 * source of truth — two competing error UIs is worse than either alone.
 */
const RULES: Record<FieldName, { message: string; valid: (v: string) => boolean }> = {
  name: {
    message: "Add a name so I know who I'm replying to.",
    valid: (v) => v.trim().length > 1,
  },
  email: {
    message: 'That address is missing something — check for a typo.',
    valid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  },
  message: {
    message: "A sentence or two is plenty — tell me what you're working on.",
    valid: (v) => v.trim().length >= 12,
  },
}

const FIELDS: FieldName[] = ['name', 'email', 'message']

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState('')

  function validate(field: FieldName, value: string) {
    const ok = RULES[field].valid(value)
    setErrors((prev) => {
      const next = { ...prev }
      if (ok) delete next[field]
      else next[field] = RULES[field].message
      return next
    })
    return ok
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const found: Partial<Record<FieldName, string>> = {}
    let firstInvalid: FieldName | null = null

    for (const field of FIELDS) {
      const value = String(data.get(field) ?? '')
      if (!RULES[field].valid(value)) {
        found[field] = RULES[field].message
        firstInvalid ??= field
      }
    }

    setErrors(found)

    if (firstInvalid) {
      setStatus('')
      document.getElementById(`f-${firstInvalid}`)?.focus()
      return
    }

    // Honest copy: nothing is wired up yet. Telling the visitor "Sent!" when
    // nothing was sent is the worst possible version of this.
    setStatus('Ready to send — point this form at your endpoint to deliver it.')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {FIELDS.map((field) => {
        const isMessage = field === 'message'
        const error = errors[field]
        const shared = {
          id: `f-${field}`,
          name: field,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `e-${field}` : undefined,
          onBlur: (e: { target: { value: string } }) => {
            if (e.target.value !== '') validate(field, e.target.value)
          },
          onChange: (e: { target: { value: string } }) => {
            if (error) validate(field, e.target.value)
          },
          className:
            'w-full rounded-control border border-hairline bg-surface px-4 py-3 text-sm text-fg transition-colors duration-200 ease-standard placeholder:text-fg-faint hover:border-hairline-strong focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-accent-wash aria-[invalid]:border-red-500',
        }

        return (
          <div key={field} className="flex flex-col gap-2">
            <label
              htmlFor={`f-${field}`}
              className="font-mono text-eyebrow text-fg-muted uppercase"
            >
              {field === 'name' ? 'Name' : field === 'email' ? 'Email' : 'Message'}
            </label>

            {isMessage ? (
              <textarea
                {...shared}
                rows={4}
                placeholder="What are you building, and what's in the way?"
                className={`${shared.className} min-h-[118px] resize-y leading-relaxed`}
              />
            ) : (
              <input
                {...shared}
                type={field === 'email' ? 'email' : 'text'}
                autoComplete={field === 'email' ? 'email' : 'name'}
                placeholder={field === 'email' ? 'you@company.com' : 'Ines Vaz'}
              />
            )}

            {error ? (
              <p id={`e-${field}`} className="text-red-400 text-xs">
                {error}
              </p>
            ) : null}
          </div>
        )
      })}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-control bg-accent px-6 py-3.5 font-medium text-accent-ink text-sm transition duration-200 ease-standard active:translate-y-px"
        >
          Send message
        </button>
        <p role="status" aria-live="polite" className="text-fg-muted text-xs">
          {status}
        </p>
      </div>
    </form>
  )
}
