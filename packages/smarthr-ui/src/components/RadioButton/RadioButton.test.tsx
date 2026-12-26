import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'

import { Fieldset } from '../FormGroup'

import { RadioButton } from './RadioButton'

import type { ReactNode } from 'react'

const ua = vi.hoisted(() => ({ isIOS: false, isMobileSafari: false }))

vi.mock('../../hooks/client/useUserAgent/ua', () => ({
  get isIOS() {
    return ua.isIOS
  },
  get isMobileSafari() {
    return ua.isMobileSafari
  },
}))

// HINT: サーバで描画したHTMLをhydrationし、その際に発生したエラー(サーバのHTMLとの食い違い)を集める
const hydrate = async (ui: ReactNode) => {
  const container = document.createElement('div')
  const errors: unknown[] = []
  const consoleError = vi.spyOn(console, 'error').mockImplementation((...rest) => {
    errors.push(rest)
  })

  document.body.appendChild(container)
  container.innerHTML = renderToString(ui)

  const serverHTML = container.innerHTML

  await act(async () => {
    hydrateRoot(container, ui, { onRecoverableError: (error) => errors.push(error) })
  })

  consoleError.mockRestore()

  return { container, serverHTML, errors }
}

describe('RadioButton', () => {
  it('defaultChecked を指定した場合(非制御)、初期状態でチェックされる', () => {
    render(
      <form>
        <Fieldset legend="RadioButton">
          <RadioButton name="radio" value="a" defaultChecked>
            選択肢A
          </RadioButton>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('radio', { name: '選択肢A' })).toBeChecked()
  })

  it('非制御の場合、同じname内でユーザー操作により排他的にチェック状態が切り替わる', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <Fieldset legend="RadioButton">
          <RadioButton name="radio" value="a" defaultChecked>
            選択肢A
          </RadioButton>
          <RadioButton name="radio" value="b">
            選択肢B
          </RadioButton>
        </Fieldset>
      </form>,
    )

    const radioA = screen.getByRole('radio', { name: '選択肢A' })
    const radioB = screen.getByRole('radio', { name: '選択肢B' })
    expect(radioA).toBeChecked()
    expect(radioB).not.toBeChecked()

    await user.click(radioB)

    expect(radioA).not.toBeChecked()
    expect(radioB).toBeChecked()
  })

  describe('サーバで描画したHTMLのhydration', () => {
    const radio = (
      <form>
        <Fieldset legend="RadioButton">
          <RadioButton name="radio" required value="a">
            選択肢A
          </RadioButton>
        </Fieldset>
      </form>
    )

    afterEach(() => {
      ua.isIOS = false
      document.body.innerHTML = ''
    })

    it('iOSの場合、サーバのHTMLと食い違わずにhydrationされ、その後にrequiredが外れること', async () => {
      ua.isIOS = true

      const { container, serverHTML, errors } = await hydrate(radio)

      expect(errors).toEqual([])
      // HINT: サーバではUAを判定できないため、サーバのHTMLはiOS以外と同じ出力になる
      expect(serverHTML).toContain('required=""')
      expect(container.querySelector('input')).not.toBeRequired()
    })

    it('iOS以外の場合、hydrationの後もrequiredが付いたままであること', async () => {
      const { container, errors } = await hydrate(radio)

      expect(errors).toEqual([])
      expect(container.querySelector('input')).toBeRequired()
    })

    it('hydrationを伴わない描画の場合、iOSでは最初からrequiredが付かないこと', () => {
      ua.isIOS = true

      render(radio)

      expect(screen.getByRole('radio')).not.toBeRequired()
    })
  })
})
