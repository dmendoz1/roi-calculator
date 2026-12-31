import {
  cloneElement,
  useId,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactElement,
} from 'react'

type TooltipChildProps = {
  'aria-describedby'?: string
}

type TooltipProps = {
  content: string
  children: ReactElement<TooltipChildProps>
}

export function Tooltip({ content, children }: TooltipProps) {
  const tooltipId = useId()
  const [open, setOpen] = useState(false)
  const describedBy = [children.props['aria-describedby'], tooltipId]
    .filter(Boolean)
    .join(' ')

  function handleBlur(event: FocusEvent<HTMLSpanElement>) {
    const nextTarget = event.relatedTarget
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setOpen(false)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation()
      setOpen(false)
    }
  }

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {cloneElement(children, {
        'aria-describedby': describedBy || undefined,
      })}
      <span
        className={`absolute top-full left-1/2 z-10 -translate-x-1/2 pt-2 ${open ? '' : 'pointer-events-none'}`}
      >
        <span
          id={tooltipId}
          role="tooltip"
          hidden={!open}
          className="block w-max max-w-56 rounded-md bg-ink px-2 py-1 text-xs text-white shadow-sm"
        >
          {content}
        </span>
      </span>
    </span>
  )
}