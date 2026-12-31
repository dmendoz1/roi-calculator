import type { ReactNode } from 'react'
import { FieldContext } from '@/components/ui/fieldContext'

type FieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  layout?: 'stacked' | 'inline'
  children: ReactNode
}

export function Field({
  id,
  label,
  hint,
  error,
  layout = 'stacked',
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  const inline = layout === 'inline'

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={
          inline
            ? 'flex items-center justify-between gap-3'
            : 'flex flex-col gap-1.5'
        }
      >
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        <FieldContext.Provider
          value={{ id, describedBy, invalid: Boolean(error) }}
        >
          {children}
        </FieldContext.Provider>
      </div>
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
