import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ErrorState } from '@/components/feedback/ErrorState'

describe('ErrorState', () => {
  it('announces the error and calls retry when requested', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()

    render(
      <ErrorState
        title="Could not load catalog"
        message="Check your connection and try again."
        retryLabel="Retry"
        onRetry={onRetry}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Could not load catalog',
    )
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Check your connection and try again.',
    )

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})