import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Field } from '@/components/ui/Field'
import { Slider } from '@/components/ui/Slider'

describe('Slider', () => {
  it('exposes a human-readable aria-valuetext', () => {
    render(
      <Field id="reduction" label="Process time reduction">
        <Slider
          min={0}
          max={100}
          step={1}
          value={25}
          valueText="25 percent"
          onChange={() => undefined}
        />
      </Field>,
    )

    const slider = screen.getByRole('slider', {
      name: 'Process time reduction',
    })

    expect(slider).toHaveAttribute('aria-valuetext', '25 percent')
    expect(slider).toHaveValue('25')
  })
})
