import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EmptyState } from '@/components/feedback/EmptyState'

describe('EmptyState', () => {
  it('renders the title and description for screen readers and sighted users', () => {
    render(
      <EmptyState
        title="No results yet"
        description="Enter valid company inputs to see projected value."
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'No results yet' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Enter valid company inputs to see projected value.'),
    ).toBeInTheDocument()
  })
})