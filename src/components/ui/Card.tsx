import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  headingId?: string
  children: ReactNode
  className?: string
}

export function Card({
  title,
  headingId,
  children,
  className = '',
}: CardProps) {
  return (
    <article
      className={`rounded-xl border border-line bg-surface p-5 shadow-sm ${className}`}
    >
      {title ? (
        <h3 id={headingId} className="text-base font-semibold tracking-tight">
          {title}
        </h3>
      ) : null}
      <div className={title ? 'mt-4' : undefined}>{children}</div>
    </article>
  )
}
