import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Select } from '@/components/ui/Select'

describe('Select', () => {
  it('uses compact padding for the small size', () => {
    render(
      <Select aria-label="Language" compact>
        <option value="en">English</option>
      </Select>,
    )

    expect(screen.getByLabelText('Language').className).toContain('px-2')
    expect(screen.getByLabelText('Language').className).toContain('py-1')
    expect(screen.getByLabelText('Language').className).not.toContain('px-3')
    expect(screen.getByLabelText('Language').className).not.toContain('py-2')
  })
})
