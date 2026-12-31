import type { ReactNode } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

type LoadingStateProps = {
  message: string
  children?: ReactNode
}

export function LoadingState({ message, children }: LoadingStateProps) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex flex-col gap-3"
      role="status"
    >
      <p className="sr-only">{message}</p>
      {children ?? (
        <>
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-24 w-full" />
        </>
      )}
    </div>
  )
}