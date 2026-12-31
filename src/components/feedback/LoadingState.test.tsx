import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LoadingState } from '@/components/feedback/LoadingState'

describe('LoadingState', () => {
  it('exposes a polite status region with an accessible message', () => {
    render(<LoadingState message="Loading projected value" />)

    const status = screen.getByRole('status')

    expect(status).toHaveAttribute('aria-busy', 'true')
    expect(status).toHaveTextContent('Loading projected value')
  })
})