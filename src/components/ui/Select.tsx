import type { SelectHTMLAttributes } from 'react'
import { useFieldControl } from '@/components/ui/fieldContext'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>

export function Select({
  id,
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
      className={`rounded-md border bg-surface px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50 ${field?.invalid ? 'border-danger' : 'border-line'} ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}
