import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'

describe('Input field', () => {
  it('associates the label and error with the input', () => {
    render(
      <Field
        id="employee-count"
        label="Employees"
        hint="Full-time staff."
        error="Enter a whole number of employees."
      >
        <Input />
      </Field>,
    )

    const input = screen.getByLabelText('Employees')

    expect(input).toHaveAccessibleDescription(
      'Full-time staff. Enter a whole number of employees.',
    )
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(
      screen.getByRole('alert'),
    ).toHaveTextContent('Enter a whole number of employees.')
  })
})
