import type { SelectHTMLAttributes } from 'react'
import { useFieldControl } from '@/components/ui/fieldContext'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  compact?: boolean
}

export function Select({
  id,
  compact = false,
  className = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  children,
  ...props
}: SelectProps) {
  const field = useFieldControl()
  const invalid = ariaInvalid ?? (field?.invalid || undefined)

  return (
    <select
      id={id ?? field?.id}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      aria-invalid={invalid}
      className={`rounded-md border bg-surface text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50 ${compact ? 'px-2 py-1' : 'px-3 py-2'} ${field?.invalid ? 'border-danger' : 'border-line'} ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}
