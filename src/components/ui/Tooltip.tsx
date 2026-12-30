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
  const [dismissed, setDismissed] = useState(false)
  const visible = open && !dismissed
  const describedBy = [children.props['aria-describedby'], tooltipId]
    .filter(Boolean)
    .join(' ')

  function show() {
    setOpen(true)
    setDismissed(false)
  }

  function hide() {
    setOpen(false)
    setDismissed(false)
  }

  function handleBlur(event: FocusEvent<HTMLSpanElement>) {
    const nextTarget = event.relatedTarget
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      hide()
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key === 'Escape' && visible) {
      event.stopPropagation()
      setDismissed(true)
    }
  }

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {cloneElement(children, {
        'aria-describedby': describedBy || undefined,
      })}
      <span
        className={`absolute top-full left-1/2 z-10 -translate-x-1/2 pt-2 ${visible ? '' : 'pointer-events-none'}`}
      >
        <span
          id={tooltipId}
          role="tooltip"
          hidden={!visible}
          className="block w-max max-w-56 rounded-md bg-ink px-2 py-1 text-xs text-white shadow-sm"
        >
          {content}
        </span>
      </span>
    </span>
  )
}
