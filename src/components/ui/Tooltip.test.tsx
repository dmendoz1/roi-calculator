import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

describe('Tooltip', () => {
  it('describes the focused trigger with the tooltip text', () => {
    render(
      <Tooltip content="Formulas are illustrative and are not financial advice.">
        <Button>Methodology</Button>
      </Tooltip>,
    )

    expect(screen.getByRole('button', { name: 'Methodology' })).toHaveAccessibleDescription(
      'Formulas are illustrative and are not financial advice.',
    )
  })

  it('dismisses on Escape without moving focus away from the trigger', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip content="Formulas are illustrative and are not financial advice.">
        <Button>Methodology</Button>
      </Tooltip>,
    )

    const button = screen.getByRole('button', { name: 'Methodology' })
    await user.tab()

    expect(button).toHaveFocus()
    expect(screen.getByRole('tooltip')).toBeVisible()

    await user.keyboard('{Escape}')

    expect(button).toHaveFocus()
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
})
