import { render, screen, waitFor } from '@testing-library/react'

import { WarningIcon } from '../../Icon'
import { Input } from '../../Input'

import { FormControl } from './FormControl'

import type { ComponentPropsWithoutRef } from 'react'

describe('FormControl', () => {
  it('errorMessagesが指定されている場合、子のinput要素にaria-invalidが付与される', () => {
    render(
      <form>
        <FormControl errorMessages="error" label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesが指定されていない場合、子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <FormControl label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('autoBindErrorInput:falseの場合、errorMessagesが指定されていても子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <FormControl errorMessages="error" autoBindErrorInput={false} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('errorMessagesを指定していなくても、子のinput要素が自身のerror propでaria-invalidを付与している場合は消されない', () => {
    render(
      <form>
        <FormControl label="label">
          <Input name="test" error />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesをObject形式で指定した場合、textが表示され、子のinput要素にaria-invalidが付与される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={{ text: 'error' }} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'error',
    )
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).toBeInTheDocument()
  })

  it('errorMessagesのiconを指定した場合はアイコンが差し替わり、nullの場合は非表示になる', () => {
    const { container } = render(
      <form>
        <FormControl
          errorMessages={[
            'default',
            { text: 'warning', icon: <WarningIcon data-testid="custom-icon" /> },
            { text: 'no icon', icon: null },
          ]}
          label="label"
        >
          <Input name="test" />
        </FormControl>
      </form>,
    )

    const messages = container.querySelectorAll('.smarthr-ui-FormControl-errorMessage')

    expect(messages).toHaveLength(3)
    expect(messages[0].querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).not.toBeNull()
    expect(messages[1].querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).toBeNull()
    expect(messages[1].querySelector('[data-testid="custom-icon"]')).not.toBeNull()
    expect(messages[2].querySelector('svg')).toBeNull()
    expect(messages[2]).toHaveTextContent('no icon')
  })

  it('errorMessagesがtype:warningのものだけの場合、表示とaria-describedbyへの関連付けはされるが、aria-invalidは付与されない', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={{ text: 'warning', type: 'warning' }} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')
    const message = container.querySelector('.smarthr-ui-FormControl-warningMessage')!

    expect(message).toHaveTextContent('warning')
    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toBeNull()
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).toHaveAttribute('aria-describedby', message.parentElement!.id)
  })

  it('errorMessagesにtype:warningとそれ以外が混在する場合、指定した順に表示され、aria-invalidが付与される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={[{ text: 'warning', type: 'warning' }, 'error']} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(
      Array.from(
        container.querySelectorAll(
          '.smarthr-ui-FormControl-warningMessage, .smarthr-ui-FormControl-errorMessage',
        ),
      ).map((e) => [e.className.includes('warningMessage') ? 'warning' : 'error', e.textContent]),
    ).toEqual([
      ['warning', 'warning'],
      ['error', 'error'],
    ])
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesのtypeに応じて、アイコンと読み上げ時のroleが切り替わる', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={['error', { text: 'warning', type: 'warning' }]} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    const error = container.querySelector('.smarthr-ui-FormControl-errorMessage')!
    const warning = container.querySelector('.smarthr-ui-FormControl-warningMessage')!

    expect(error.querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).not.toBeNull()
    expect(error.querySelector('[role="alert"]')).not.toBeNull()
    expect(warning.querySelector('.smarthr-ui-FormControl-warningMessage-Icon')).not.toBeNull()
    expect(warning.querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).toBeNull()
    expect(warning.querySelector('[role="status"]')).not.toBeNull()
    expect(warning.querySelector('[role="alert"]')).toBeNull()
  })

  it('errorMessagesのroleを指定した場合、typeに関わらず指定したroleになる', () => {
    const { container } = render(
      <form>
        <FormControl
          errorMessages={[
            { text: 'error', role: 'status' },
            { text: 'warning', type: 'warning', role: 'alert' },
          ]}
          label="label"
        >
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(
      container.querySelector('.smarthr-ui-FormControl-errorMessage [role="status"]'),
    ).not.toBeNull()
    expect(
      container.querySelector('.smarthr-ui-FormControl-warningMessage [role="alert"]'),
    ).not.toBeNull()
  })

  it('errorMessagesがエラーから警告のみに変わるとaria-invalidが外れ、エラーに戻ると再度付与される', async () => {
    const renderTarget = (
      errorMessages: ComponentPropsWithoutRef<typeof FormControl>['errorMessages'],
    ) => (
      <form>
        <FormControl errorMessages={errorMessages} label="label">
          <Input name="test" />
        </FormControl>
      </form>
    )
    const { rerender } = render(renderTarget(['error', { text: 'warning', type: 'warning' }]))
    const input = screen.getByRole('textbox')

    expect(input).toHaveAttribute('aria-invalid', 'true')

    rerender(renderTarget({ text: 'warning', type: 'warning' }))
    await waitFor(() => expect(input).not.toHaveAttribute('aria-invalid'))

    rerender(renderTarget('error'))
    await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'))
  })

  it('errorMessagesが警告のみでも、子のinput要素が自身のerror propで付与したaria-invalidは消されない', () => {
    render(
      <form>
        <FormControl errorMessages={{ text: 'warning', type: 'warning' }} label="label">
          <Input name="test" error />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesにSetなどtextを持たないobjectを指定した場合、従来どおりそのまま表示される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={[new Set(['error1', 'error2'])]} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'error1error2',
    )
  })

  it('errorMessagesの要素が配列の場合、従来どおりそのまま表示される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={[['error1', 'error2']]} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'error1error2',
    )
  })

  it('suffixを持つInputのaria-labelledbyに、label id・input id・suffix idが順に合流する', () => {
    render(
      <form>
        <FormControl label="定員">
          <Input name="test" suffix="名" />
        </FormControl>
      </form>,
    )

    const textbox = screen.getByRole('textbox')
    const labelledBy = textbox.getAttribute('aria-labelledby')!.split(' ')
    const labelId = screen.getByText('定員').closest('.smarthr-ui-FormControl-label')!.id

    expect(labelledBy).toHaveLength(3)
    expect(labelledBy[0]).toBe(labelId)
    expect(textbox).toHaveAccessibleName('定員 名')
  })

  it('利用者が指定したaria-labelledbyは保持されたまま、label/prefix/suffix idが合流する', () => {
    const externalLabelId = 'external-label'

    render(
      <form>
        <span id={externalLabelId}>外部ラベル</span>
        <FormControl label="定員">
          <Input name="test" aria-labelledby={externalLabelId} suffix="名" />
        </FormControl>
      </form>,
    )

    const textbox = screen.getByRole('textbox')
    const labelledBy = textbox.getAttribute('aria-labelledby')!.split(' ')
    const labelId = screen.getByText('定員').closest('.smarthr-ui-FormControl-label')!.id

    expect(labelledBy[0]).toBe(labelId)
    expect(labelledBy).toContain(externalLabelId)
    expect(textbox).toHaveAccessibleName('定員 外部ラベル 名')
  })

  // HINT: labelが縦方向のwrapper直下に来るとalign-items:stretchで全幅に広がり、
  // テキストが無い部分をクリックしても入力要素にフォーカスが移ってしまう
  describe.each([
    ['subActionAreaが指定されていない場合', undefined],
    [
      'subActionAreaが指定されている場合',
      <button key="sub" type="button">
        sub
      </button>,
    ],
  ])('%s', (_, subActionArea) => {
    it('label要素がwrapper直下に配置されない', () => {
      const { container } = render(
        <form>
          <FormControl label="label" subActionArea={subActionArea}>
            <Input name="test" />
          </FormControl>
        </form>,
      )

      const wrapper = container.querySelector('.smarthr-ui-FormControl')
      const label = container.querySelector('.smarthr-ui-FormControl-label')

      expect(label).not.toBeNull()
      expect(label!.parentElement).not.toBe(wrapper)
    })
  })
})
