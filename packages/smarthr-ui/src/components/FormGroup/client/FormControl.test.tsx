import { render, screen } from '@testing-library/react'

// HINT: classNameの衝突の解決(shr-プレフィックス)を、利用時と同じ設定で確認する
import '../../../configureTwMerge'
import { Input } from '../../Input'

import { FormControl } from './FormControl'

describe('FormControl', () => {
  describe('label.position', () => {
    it('指定しない場合、ラベルと入力要素は縦に並ぶ', () => {
      const { container } = render(
        <form>
          <FormControl label="label">
            <Input name="test" />
          </FormControl>
        </form>,
      )

      const wrapper = container.querySelector('.smarthr-ui-FormControl')

      expect(wrapper).toHaveClass('shr-flex-col')
      expect(wrapper).not.toHaveClass('shr-flex-row')
    })

    it('left を指定した場合、ラベルと入力要素が横に並び、ラベルは折り返さない', () => {
      const { container } = render(
        <form>
          <FormControl label={{ text: 'label', position: 'left' }}>
            <Input name="test" />
          </FormControl>
        </form>,
      )

      const wrapper = container.querySelector('.smarthr-ui-FormControl')

      expect(wrapper).toHaveClass('shr-flex-row', 'shr-items-center', 'shr-gap-x-0.5')
      expect(wrapper).not.toHaveClass('shr-flex-col')
      expect(container.querySelector('label')!.parentElement).toHaveClass(
        'shr-whitespace-nowrap',
        'shr-shrink-0',
      )
    })

    it('left を指定した場合も、ラベルは入力要素に紐づく', () => {
      render(
        <form>
          <FormControl label={{ text: 'label', position: 'left' }}>
            <Input name="test" />
          </FormControl>
        </form>,
      )

      expect(screen.getByRole('textbox', { name: 'label' })).toBeInTheDocument()
    })
  })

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
})
