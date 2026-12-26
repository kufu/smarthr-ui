import { render, screen } from '@testing-library/react'

import { Input } from '../../Input'

import { FormControl } from './FormControl'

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

  describe('errorMessagesのObject形式', () => {
    it('groupを指定していない場合、textがそのまま表示され、子のinput要素にaria-invalidが付与される', () => {
      render(
        <form>
          <FormControl errorMessages={['error1', { text: 'error2' }]} label="label">
            <Input name="test" />
          </FormControl>
        </form>,
      )

      const messages = document.querySelectorAll('.smarthr-ui-FormControl-errorMessage')

      expect(messages).toHaveLength(2)
      expect(messages[0]).toHaveTextContent('error1')
      expect(messages[1]).toHaveTextContent('error2')
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    })

    it.each([
      ['Set', new Set(['a', 'b'])],
      ['入れ子の配列', [['a', 'b']]],
    ])('%sは、ReactNodeとしてそのまま表示される', (_, errorMessages) => {
      render(
        <form>
          <FormControl errorMessages={errorMessages} label="label">
            <Input name="test" />
          </FormControl>
        </form>,
      )

      expect(document.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent('ab')
    })
  })
})
