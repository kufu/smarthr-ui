import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'

import { FormControl } from '../FormGroup'

import { Select } from './Select'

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

describe('Select', () => {
  it('defaultValue のみ指定した場合(非制御)、初期選択値が反映される', () => {
    render(
      <form>
        <FormControl label="Select">
          <Select
            name="select"
            defaultValue="b"
            options={[
              { label: 'A', value: 'a' },
              { label: 'B', value: 'b' },
            ]}
          />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('combobox')).toHaveValue('b')
  })

  it('defaultValue のみ指定した場合(非制御)、ユーザー操作で選択値が切り替わる', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <FormControl label="Select">
          <Select
            name="select"
            defaultValue="b"
            options={[
              { label: 'A', value: 'a' },
              { label: 'B', value: 'b' },
            ]}
          />
        </FormControl>
      </form>,
    )

    await user.selectOptions(screen.getByRole('combobox'), 'a')

    expect(screen.getByRole('combobox')).toHaveValue('a')
  })

  describe('サーバで描画したHTMLのhydration', () => {
    const select = (
      <form>
        <FormControl label="Select">
          <Select
            name="select"
            required
            options={[
              { label: 'A', value: 'a' },
              { label: 'B', value: 'b' },
            ]}
          />
        </FormControl>
      </form>
    )

    afterEach(() => {
      ua.isIOS = false
      ua.isMobileSafari = false
      document.body.innerHTML = ''
    })

    it('iPhoneのSafariの場合、サーバのHTMLと食い違わずにhydrationされ、その後にoptgroupが足されrequiredが外れること', async () => {
      ua.isIOS = true
      ua.isMobileSafari = true

      const { container, serverHTML, errors } = await hydrate(select)

      expect(errors).toEqual([])
      // HINT: サーバではUAを判定できないため、サーバのHTMLはiOS以外と同じ出力になる
      expect(serverHTML).toContain('required=""')
      expect(serverHTML).not.toContain('<optgroup')

      const element = container.querySelector('select')!

      expect(element).not.toBeRequired()
      expect(element.querySelector('optgroup.shr-hidden')).toBeInTheDocument()
    })

    it('iOS以外の場合、hydrationの後もrequiredが付いたままで、optgroupは足されないこと', async () => {
      const { container, errors } = await hydrate(select)

      expect(errors).toEqual([])

      const element = container.querySelector('select')!

      expect(element).toBeRequired()
      expect(element.querySelector('optgroup')).not.toBeInTheDocument()
    })

    it('hydrationを伴わない描画の場合、iPhoneのSafariでは最初からoptgroupがあり、requiredが付かないこと', () => {
      ua.isIOS = true
      ua.isMobileSafari = true

      render(select)

      const element = screen.getByRole('combobox')

      expect(element).not.toBeRequired()
      expect(element.querySelector('optgroup.shr-hidden')).toBeInTheDocument()
    })
  })
})
