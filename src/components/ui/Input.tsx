import type { InputHTMLAttributes } from 'react'
import { useFieldControl } from '@/components/ui/fieldContext'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({
  id,
  className = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const field = useFieldControl()
  const invalid = ariaInvalid ?? (field?.invalid || undefined)

  return (
    <input
      id={id ?? field?.id}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      aria-invalid={invalid}
      className={`w-full rounded-md border bg-surface px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50 ${field?.invalid ? 'border-danger' : 'border-line'} ${className}`}
      {...props}
    />
  )
}
