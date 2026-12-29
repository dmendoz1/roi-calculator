import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  it('switches shell copy to Spanish and updates the document language', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(screen.getByLabelText('Language'), 'es')

    expect(
      screen.getByRole('heading', { name: 'Calculadora de valor Northstar' }),
    ).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('es')
    expect(screen.getByLabelText('Idioma')).toHaveValue('es')
  })
})
