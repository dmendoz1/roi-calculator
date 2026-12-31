import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

type ErrorStateProps = {
  title: string
  message: string
  retryLabel?: string
  onRetry?: () => void
}

export function ErrorState({
  title,
  message,
  retryLabel,
  onRetry,
}: ErrorStateProps) {
  const showRetry = Boolean(retryLabel && onRetry)

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-lg border border-danger/30 bg-danger/5 p-4"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-danger"
        />
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-ink">{title}</h4>
          <p className="mt-1 text-sm text-muted">{message}</p>
        </div>
      </div>
      {showRetry ? (
        <Button className="self-start" variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}