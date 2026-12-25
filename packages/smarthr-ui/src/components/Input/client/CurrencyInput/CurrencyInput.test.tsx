import { act, render, screen, waitFor } from '@testing-library/react'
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

  it('非制御で値を変更後、form.reset()を呼ぶとdefaultValueのフォーマット済みの値に戻ること', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')
    await user.tab()

    expect(input).toHaveValue('2,000,000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    // HINT: resetイベントは実際に値がリセットされる前に発火するため、
    // CurrencyInput側はrequestAnimationFrameで次のフレームまでフォーマットを遅延させている
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(input).toHaveValue('1,000')
  })

  it('非制御で値を変更しフォーカスした状態のままform.reset()を呼ぶと、カンマなしでdefaultValueに戻ること', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')

    expect(input).toHaveValue('2000000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(input).toHaveValue('1000')
  })

  it('defaultValueにカンマが含まれている場合、フォーカスした状態のままform.reset()を呼ぶと、カンマを取り除いた値に戻り、続けて入力しても不正な値にならないこと', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1,000" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    // HINT: ネイティブのresetはdefaultValueの文字列("1,000")をそのまま戻すため、
    // フォーカス中はフォーカス時と同様にカンマを取り除く
    expect(input).toHaveValue('1000')

    await user.type(input, '2')

    expect(input).toHaveValue('10002')

    await user.tab()

    expect(input).toHaveValue('10,002')
  })

  it('非制御で値を変更後、reset用のボタンを押すとdefaultValueのフォーマット済みの値に戻ること', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
        <button type="reset">リセット</button>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')
    await user.click(screen.getByRole('button', { name: 'リセット' }))

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(input).toHaveValue('1,000')
  })

  it('formのactionが成功した際の自動reset(React 19)でも、defaultValueのフォーマット済みの値に戻ること', async () => {
    const user = userEvent.setup()
    const action = vi.fn(async () => {})

    render(
      <form action={action}>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1000" />
        </FormControl>
        <button type="submit">送信</button>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')
    await user.click(screen.getByRole('button', { name: '送信' }))

    await waitFor(() => expect(action).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(input).toHaveValue('1,000'))
  })

  it('入力欄でEnterを押して送信し、formのactionが成功した際の自動reset(React 19)では、フォーカスが残っているためカンマなしの値に戻り、続けて入力しても不正な値にならないこと', async () => {
    const user = userEvent.setup()
    const action = vi.fn(async () => {})

    render(
      <form action={action}>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" defaultValue="1,000" />
        </FormControl>
        <button type="submit">送信</button>
      </form>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000{Enter}')

    await waitFor(() => expect(action).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(input).toHaveValue('1000'))

    await user.type(input, '2')

    expect(input).toHaveValue('10002')

    await user.tab()

    expect(input).toHaveValue('10,002')
  })

  it('StrictMode下でも、非制御で値を変更後form.reset()を呼ぶとdefaultValueのフォーマット済みの値に戻ること', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <StrictMode>
        <form>
          <FormControl label="CurrencyInput">
            <CurrencyInput name="currency" defaultValue="1000" />
          </FormControl>
        </form>
      </StrictMode>,
    )

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000000')
    await user.tab()

    expect(input).toHaveValue('2,000,000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(input).toHaveValue('1,000')
  })

  it('制御時(value指定)、フォーマットされていない値を渡している場合も、form.reset()を呼んだ後にフォーマット済みの値が表示されること', async () => {
    const { container } = render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" value="1000" onChange={() => {}} />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveValue('1,000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    // HINT: ネイティブのresetは、制御時もvalue属性の文字列("1000")をそのまま戻すため、次のフレームでフォーマットし直す
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(input).toHaveValue('1,000')
  })

  it('制御時(value指定)、stateで値を管理している場合も、form.reset()を呼んだ後にフォーマット済みの値が表示されること', async () => {
    const user = userEvent.setup()

    const Controlled = () => {
      const [value, setValue] = useState('1000')

      return (
        <form>
          <FormControl label="CurrencyInput">
            <CurrencyInput
              name="currency"
              value={value}
              onChange={(e) => setValue(e.currentTarget.value)}
            />
          </FormControl>
        </form>
      )
    }

    const { container } = render(<Controlled />)

    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.clear(input)
    await user.type(input, '2000')
    await user.tab()

    expect(input).toHaveValue('2,000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    // HINT: 制御時はstateの値が正のため、resetしてもstateの値(2000)のまま
    expect(input).toHaveValue('2,000')
  })

  it('制御時(value指定)、フォーカスした状態のままform.reset()を呼ぶと、カンマなしの値のままであること', async () => {
    const user = userEvent.setup()

    const Controlled = () => {
      const [value, setValue] = useState('1000')

      return (
        <form>
          <FormControl label="CurrencyInput">
            <CurrencyInput
              name="currency"
              value={value}
              onChange={(e) => setValue(e.currentTarget.value)}
            />
          </FormControl>
        </form>
      )
    }

    const { container } = render(<Controlled />)

    const input = screen.getByRole('textbox')

    expect(input).toHaveValue('1,000')

    await user.click(input)

    expect(input).toHaveValue('1000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    // HINT: フォーカス中はresetされてもカンマを付けない
    expect(input).toHaveValue('1000')

    await user.type(input, '2')

    expect(input).toHaveValue('10002')

    await user.tab()

    expect(input).toHaveValue('10,002')
  })

  it('制御時(value指定)、フォーマット済みの値を渡している場合は、form.reset()を呼んでも表示が変わらないこと', () => {
    const { container } = render(
      <form>
        <FormControl label="CurrencyInput">
          <CurrencyInput name="currency" value="2,000,000" onChange={() => {}} />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveValue('2,000,000')

    act(() => {
      container.querySelector('form')!.reset()
    })

    expect(input).toHaveValue('2,000,000')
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

  it.each(['1000', '1,000'])(
    'autoFocusを指定し、onFormatValueでstateを更新している場合(制御、value="%s")も、マウント時点でカンマなしの値になり、カンマ付きの値でonFormatValueが呼ばれないこと',
    async (initialValue) => {
      const user = userEvent.setup()
      const onFormatValue = vi.fn()

      const Controlled = () => {
        const [value, setValue] = useState(initialValue)

        return (
          <form>
            <FormControl label="CurrencyInput">
              <CurrencyInput
                name="currency"
                value={value}
                // eslint-disable-next-line jsx-a11y/no-autofocus -- autoFocus時の挙動を検証するため
                autoFocus
                onChange={(e) => setValue(e.currentTarget.value)}
                onFormatValue={(formatted) => {
                  onFormatValue(formatted)
                  setValue(formatted)
                }}
              />
            </FormControl>
          </form>
        )
      }

      render(<Controlled />)

      const input = screen.getByRole('textbox')

      expect(input).toHaveFocus()
      expect(input).toHaveValue('1000')
      // HINT: フォーカス中にカンマ付きの値でstateが更新されると、入力継続時に不正な値になる
      expect(onFormatValue).not.toHaveBeenCalledWith('1,000')

      await user.keyboard('2')

      expect(input).toHaveValue('10002')

      await user.tab()

      expect(input).toHaveValue('10,002')
      expect(onFormatValue).toHaveBeenLastCalledWith('10,002')
    },
  )
})
