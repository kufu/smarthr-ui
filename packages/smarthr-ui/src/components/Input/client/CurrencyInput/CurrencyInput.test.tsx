import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { StrictMode, useState } from 'react'

import { FormControl } from '../../../FormGroup'

import { CurrencyInput } from './CurrencyInput'

describe('CurrencyInput', () => {
  it('defaultValue のみ指定した場合(非制御)、マウント時にフォーマットされた値が表示される', () => {
    render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveValue('1,000')
  })

  it('defaultValue のみ指定した場合(非制御)、フォーカス時はカンマなしの生の値になる', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)

    expect(input).toHaveValue('1000')
  })

  it('defaultValue のみ指定した場合(非制御)、フォーカス中のユーザー入力で値が更新される', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.type(input, '5')

    expect(input).toHaveValue('10005')
  })

  it('defaultValue のみ指定した場合(非制御)、フォーカスを外すと再度フォーマットされる', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.tab()

    expect(input).toHaveValue('1,000')
  })

  it('autoFocusを指定した場合(非制御)、マウント時点でフォーカスされているためカンマなしの値になり、続けて入力しても不正な値にならないこと', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          {/* eslint-disable-next-line jsx-a11y/no-autofocus -- autoFocus時の挙動を検証するため */}
          <CurrencyInput name="currency" defaultValue="1000" autoFocus />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveFocus()
    expect(input).toHaveValue('1000')

    await user.keyboard('2')

    expect(input).toHaveValue('10002')

    await user.tab()

    expect(input).toHaveValue('10,002')
  })

  it('autoFocusを指定し、defaultValueにカンマが含まれている場合(非制御)も、マウント時点でカンマなしの値になること', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          {/* eslint-disable-next-line jsx-a11y/no-autofocus -- autoFocus時の挙動を検証するため */}
          <CurrencyInput name="currency" defaultValue="1,000" autoFocus />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveFocus()
    expect(input).toHaveValue('1000')

    await user.keyboard('2')
    await user.tab()

    expect(input).toHaveValue('10,002')
  })

  it('StrictMode下でも、autoFocusを指定した場合(非制御)はマウント時点でカンマなしの値になること', () => {
    render(
      <StrictMode>
        <form>
          <FormControl label="CurrencyInput">
            {/* eslint-disable-next-line jsx-a11y/no-autofocus -- autoFocus時の挙動を検証するため */}
            <CurrencyInput name="currency" defaultValue="1000" autoFocus />
          </FormControl>
        </form>
      </StrictMode>,
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveFocus()
    expect(input).toHaveValue('1000')
  })

  it('autoFocusを指定した場合(制御)も、マウント時点でカンマなしの値になり、フォーカスを外すとフォーマットされること', async () => {
    const user = userEvent.setup()

    const Controlled = () => {
      const [value, setValue] = useState('1000')

      return (
        <form>
          <FormControl label="CurrencyInput">
            <CurrencyInput
              name="currency"
              value={value}
              // eslint-disable-next-line jsx-a11y/no-autofocus -- autoFocus時の挙動を検証するため
              autoFocus
              onChange={(e) => setValue(e.currentTarget.value)}
            />
          </FormControl>
        </form>
      )
    }

    render(<Controlled />)

    const input = screen.getByRole('textbox')

    expect(input).toHaveFocus()
    expect(input).toHaveValue('1000')

    await user.keyboard('2')
    await user.tab()

    expect(input).toHaveValue('10,002')
  })
})
