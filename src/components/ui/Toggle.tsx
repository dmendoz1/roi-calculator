import type { InputHTMLAttributes } from 'react'
import { useFieldControl } from '@/components/ui/fieldContext'

type ToggleProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'role'
>

export function Toggle({
  id,
  className = '',
  checked,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: ToggleProps) {
  const field = useFieldControl()
  const invalid = ariaInvalid ?? (field?.invalid || undefined)

  return (
    <input
      type="checkbox"
      role="switch"
      id={id ?? field?.id}
      checked={checked}
      aria-checked={checked}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      aria-invalid={invalid}
      className={`peer relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors checked:bg-accent disabled:cursor-not-allowed disabled:opacity-50 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:content-[''] checked:after:translate-x-4 ${className}`}
      {...props}
    />
  )
}
