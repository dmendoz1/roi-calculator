import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '@/app/App'

describe('App', () => {
  it('renders the branded calculator shell', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Northstar Value Calculator' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/illustrative estimates only/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Company inputs' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Projected value' }),
    ).toBeInTheDocument()
  })
})
