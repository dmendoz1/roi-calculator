import type { InputHTMLAttributes } from 'react'
import { useFieldControl } from '@/components/ui/fieldContext'

type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  valueText: string
}

export function Slider({
  id,
  className = '',
  valueText,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SliderProps) {
  const field = useFieldControl()
  const invalid = ariaInvalid ?? (field?.invalid || undefined)

  return (
    <input
      type="range"
      id={id ?? field?.id}
      aria-valuetext={valueText}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      aria-invalid={invalid}
      className={`w-full accent-accent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
